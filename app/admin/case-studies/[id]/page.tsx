// app/admin/case-studies/[id]/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import CaseStudyForm from '../../components/CaseStudyForm';
import { fetchFromApi } from '@/lib/api-client';

interface CaseStudyPageProps {
  params: Promise<{ id: string }>;
}

export default function DirectCaseStudyEdit({ params }: CaseStudyPageProps) {
  const resolvedParams = React.use(params);
  const id = resolvedParams.id;

  const [caseStudy, setCaseStudy] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchFromApi<any>(`/api/case-studies?id=${id}`)
      .then(res => {
        if (res.success && res.data) {
          setCaseStudy(res.data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load case study:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin" />
      </div>
    );
  }

  if (!caseStudy) {
    return (
      <div className="p-12 text-center text-admin-muted">
        <h2 className="text-lg font-bold text-admin-white">Case study not found</h2>
        <p className="text-xs mt-1">The requested portfolio record could not be retrieved from the database.</p>
      </div>
    );
  }

  return <CaseStudyForm initialData={caseStudy} isEdit={true} />;
}
