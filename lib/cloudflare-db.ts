// lib/cloudflare-db.ts
import { db } from '@/lib/firebase';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  orderBy, 
  limit,
  setDoc,
  getDoc
} from 'firebase/firestore';

export interface DbResult<T> {
  results: T[];
  success: boolean;
  error?: string;
}

const isCloudflare = typeof process !== 'undefined' && process.env.DB !== undefined;

export async function runQuery<T>(sql: string, params: any[] = []): Promise<DbResult<T>> {
  if (isCloudflare) {
    try {
      const binding = (process.env as any).DB;
      const stmt = binding.prepare(sql);
      const res = await stmt.bind(...params).all();
      return {
        results: res.results as T[],
        success: true
      };
    } catch (err: any) {
      console.error('D1 Database Query Error:', err);
      return {
        results: [],
        success: false,
        error: err.message
      };
    }
  } else {
    // Local Node/Edge Dev Fallback: Gracefully query Firebase Firestore collections
    const normalizedSql = sql.trim().replace(/\s+/g, ' ').toLowerCase();
    
    try {
      if (normalizedSql.startsWith('select')) {
        let tableName = '';
        if (normalizedSql.includes('from posts')) tableName = 'posts';
        else if (normalizedSql.includes('from leads')) tableName = 'leads';
        else if (normalizedSql.includes('from orders')) tableName = 'orders';
        else if (normalizedSql.includes('from products')) tableName = 'products';

        if (!tableName) throw new Error('Unsupported table query in Firestore mock');

        const colRef = collection(db, tableName);
        let q = query(colRef);

        // Simple filtering: WHERE id = ? or WHERE slug = ?
        if (normalizedSql.includes('where id =') || normalizedSql.includes('where id=?')) {
          const idVal = params[0];
          q = query(colRef, where('id', '==', Number(idVal)));
        } else if (normalizedSql.includes('where slug =') || normalizedSql.includes('where slug=?')) {
          const slugVal = params[0];
          q = query(colRef, where('slug', '==', slugVal));
        }

        const snapshot = await getDocs(q);
        const results = snapshot.docs.map(doc => ({
          id: doc.data().id,
          ...doc.data()
        })) as T[];

        // Handle desc sorting
        if (normalizedSql.includes('order by created_at desc') || normalizedSql.includes('order by id desc')) {
          results.sort((a: any, b: any) => b.id - a.id);
        }

        return { results, success: true };
      }

      if (normalizedSql.startsWith('insert into')) {
        let tableName = '';
        if (normalizedSql.includes('into posts')) tableName = 'posts';
        else if (normalizedSql.includes('into leads')) tableName = 'leads';
        else if (normalizedSql.includes('into orders')) tableName = 'orders';
        else if (normalizedSql.includes('into products')) tableName = 'products';

        if (!tableName) throw new Error('Unsupported insert table in Firestore mock');

        const fieldsMatch = sql.match(/\(([^)]+)\)/);
        if (!fieldsMatch) throw new Error('Could not parse insert fields');
        
        const fields = fieldsMatch[1].split(',').map(f => f.trim());
        const newRow: any = { id: Date.now() };

        fields.forEach((field, index) => {
          newRow[field] = params[index];
        });

        // Write to Firestore with custom doc name matching ID
        await setDoc(doc(db, tableName, newRow.id.toString()), newRow);

        return { results: [newRow], success: true };
      }

      if (normalizedSql.startsWith('update')) {
        let tableName = '';
        if (normalizedSql.includes('update posts')) tableName = 'posts';
        else if (normalizedSql.includes('update leads')) tableName = 'leads';
        else if (normalizedSql.includes('update orders')) tableName = 'orders';
        else if (normalizedSql.includes('update products')) tableName = 'products';

        if (!tableName) throw new Error('Unsupported update table in Firestore mock');

        const idVal = params[params.length - 1];
        
        // Find doc matching this idVal
        const colRef = collection(db, tableName);
        const q = query(colRef, where('id', '==', Number(idVal)));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          const docId = snapshot.docs[0].id;
          const currentData = snapshot.docs[0].data();
          const fieldsMatch = sql.match(/set\s+([^where]+)/i);
          
          if (fieldsMatch) {
            const updates = fieldsMatch[1].split(',').map(f => f.split('=')[0].trim());
            const updatedData: any = {};
            
            updates.forEach((field, idx) => {
              updatedData[field] = params[idx];
            });

            await updateDoc(doc(db, tableName, docId), updatedData);
            return { results: [{ ...currentData, ...updatedData }], success: true };
          }
        }
        
        return { results: [], success: false, error: 'Record not found in Firestore' };
      }

      if (normalizedSql.startsWith('delete')) {
        let tableName = '';
        if (normalizedSql.includes('from posts')) tableName = 'posts';
        else if (normalizedSql.includes('from leads')) tableName = 'leads';
        else if (normalizedSql.includes('from orders')) tableName = 'orders';
        else if (normalizedSql.includes('from products')) tableName = 'products';

        if (!tableName) throw new Error('Unsupported delete table in Firestore mock');

        const idVal = params[0];
        
        // Find doc matching this idVal
        const colRef = collection(db, tableName);
        const q = query(colRef, where('id', '==', Number(idVal)));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          const docId = snapshot.docs[0].id;
          await deleteDoc(doc(db, tableName, docId));
          return { results: [], success: true };
        }

        return { results: [], success: true };
      }

      return { results: [], success: true };
    } catch (e: any) {
      console.error('Firestore Local Database Fallback Error:', e);
      return { results: [], success: false, error: e.message };
    }
  }
}
