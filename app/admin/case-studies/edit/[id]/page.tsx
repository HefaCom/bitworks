// app/admin/case-studies/edit/[id]/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import CaseStudyForm from '../../../components/CaseStudyForm';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES } from '@/lib/admin-routes';

export default function EditCaseStudyPage() {
  const params = useParams();
  const id = params?.id as string;

  const [caseStudy, setCaseStudy] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchFromApi<any>(`/api/case-studies?id=${encodeURIComponent(id)}`)
      .then((res) => {
        if (res.success && res.data) {
          setCaseStudy(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load case study:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
      </div>
    );
  }

  if (!caseStudy) {
    return (
      <div className="p-12 rounded-2xl bg-white border border-slate-200/80 text-center space-y-3">
        <h2 className="text-lg font-extrabold text-[#071124]">Case study not found</h2>
        <p className="text-xs text-slate-500">
          The requested portfolio record could not be retrieved from the database.
        </p>
        <Link
          href={ADMIN_ROUTES.caseStudies}
          className="inline-flex items-center px-4 py-2 rounded-full bg-[#071124] text-white text-xs font-bold"
        >
          Back to Case Studies
        </Link>
      </div>
    );
  }

  return <CaseStudyForm initialData={caseStudy} isEdit={true} />;
}
