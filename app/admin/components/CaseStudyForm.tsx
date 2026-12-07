// app/admin/components/CaseStudyForm.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Save,
  Plus,
  Trash2,
  Sparkles,
  Target,
  CheckCircle,
  AlertCircle,
  Image as ImageIcon,
  ExternalLink,
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import {
  ProjectComparison,
  parseProjectComparison,
  resolveProjectComparison,
} from '@/app/data/projects';
import AdminPageHeader from './AdminPageHeader';
import MediaPickerModal, { type GalleryMediaItem } from './MediaPickerModal';

function parseArrayField<T>(val: unknown, fallback: T[] = []): T[] {
  if (Array.isArray(val)) return val as T[];
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val || '[]');
      return Array.isArray(parsed) ? (parsed as T[]) : fallback;
    } catch {
      return fallback;
    }
  }
  return fallback;
}

interface ResultMetric {
  metric: string;
  value: string;
  description: string;
}

interface CaseStudyFormProps {
  initialData?: any;
  isEdit?: boolean;
}

export default function CaseStudyForm({ initialData, isEdit = false }: CaseStudyFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title || '');
  const [id, setId] = useState(initialData?.id || '');
  const [category, setCategory] = useState(initialData?.category || 'Custom Software Development');
  const [client, setClient] = useState(initialData?.client || '');
  const [duration, setDuration] = useState(initialData?.duration || '8 Weeks');
  const [budget, setBudget] = useState(initialData?.budget || 'Custom Scope');
  const [color, setColor] = useState(initialData?.color || 'blue');
  const [liveUrl, setLiveUrl] = useState(initialData?.live_url || initialData?.liveUrl || '');
  const [githubUrl, setGithubUrl] = useState(initialData?.github_url || initialData?.githubUrl || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [longDescription, setLongDescription] = useState(
    initialData?.long_description || initialData?.longDescription || ''
  );
  const [status, setStatus] = useState(initialData?.status || 'published');
  const [featured, setFeatured] = useState(initialData?.featured ? 1 : 0);

  const initialTechnologies = parseArrayField<string>(initialData?.technologies);
  const initialFeatures = parseArrayField<string>(initialData?.features);
  const initialImages = parseArrayField<string>(initialData?.images);
  const initialResults = parseArrayField<ResultMetric>(initialData?.results, [
    { metric: 'Uptime Reliability', value: '99.98%', description: 'Fault-tolerant multi-region deployment' },
    { metric: 'Transaction Speed', value: '<450ms', description: 'Real-time webhook reconciliation' },
  ]);

  const [techInput, setTechInput] = useState('');
  const [technologies, setTechnologies] = useState<string[]>(initialTechnologies);

  const [featureInput, setFeatureInput] = useState('');
  const [features, setFeatures] = useState<string[]>(initialFeatures);

  const [imageInput, setImageInput] = useState('');
  const [images, setImages] = useState<string[]>(initialImages);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const [results, setResults] = useState<ResultMetric[]>(initialResults);

  const initialComparison: ProjectComparison =
    parseProjectComparison(initialData?.comparison) ||
    (isEdit && initialData
      ? resolveProjectComparison({
          id: initialData.id || '',
          title: initialData.title || '',
          category: initialData.category || 'Custom Software Development',
          description: initialData.description || '',
          longDescription: initialData.long_description || initialData.longDescription || '',
          client: initialData.client || '',
          duration: initialData.duration || '8 Weeks',
          budget: initialData.budget || 'Custom Scope',
          color: initialData.color || 'blue',
          technologies: initialTechnologies,
          features: initialFeatures,
          results: initialResults,
          images: initialImages,
        })
      : {
          challengeSummary: '',
          challengePoints: [],
          solutionSummary: '',
          solutionPoints: [],
        });

  const [challengeSummary, setChallengeSummary] = useState(initialComparison.challengeSummary);
  const [challengePoints, setChallengePoints] = useState<string[]>(initialComparison.challengePoints);
  const [challengePointInput, setChallengePointInput] = useState('');

  const [solutionSummary, setSolutionSummary] = useState(initialComparison.solutionSummary);
  const [solutionPoints, setSolutionPoints] = useState<string[]>(initialComparison.solutionPoints);
  const [solutionPointInput, setSolutionPointInput] = useState('');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Preload ?image= when dispatched from App Gallery
  useEffect(() => {
    if (isEdit || typeof window === 'undefined') return;
    const img = new URLSearchParams(window.location.search).get('image');
    if (img) {
      setImages((prev) => (prev.includes(img) ? prev : [img, ...prev]));
    }
  }, [isEdit]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEdit && !id) {
      setId(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
  };

  const handleAddTech = () => {
    if (techInput.trim()) {
      setTechnologies([...technologies, techInput.trim()]);
      setTechInput('');
    }
  };

  const handleAddFeature = () => {
    if (featureInput.trim()) {
      setFeatures([...features, featureInput.trim()]);
      setFeatureInput('');
    }
  };

  const handleAddImage = () => {
    if (imageInput.trim()) {
      setImages([...images, imageInput.trim()]);
      setImageInput('');
    }
  };

  const handleGallerySelect = (asset: GalleryMediaItem) => {
    setImages((prev) => (prev.includes(asset.url) ? prev : [...prev, asset.url]));
  };

  const handleAutoPopulateComparison = () => {
    const generated = resolveProjectComparison({
      id: id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      title: title || 'Custom Project',
      category: category || 'Custom Software Development',
      description,
      longDescription: longDescription || description,
      client,
      duration,
      budget,
      color,
      technologies,
      features,
      results,
      images,
    });
    setChallengeSummary(generated.challengeSummary);
    setChallengePoints(generated.challengePoints);
    setSolutionSummary(generated.solutionSummary);
    setSolutionPoints(generated.solutionPoints);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) {
      setError('Project title is required.');
      return;
    }

    setSaving(true);
    setError('');
    setSuccess('');

    const cleanedChallengePoints = challengePoints.map((pt) => pt.trim()).filter(Boolean);
    const cleanedSolutionPoints = solutionPoints.map((pt) => pt.trim()).filter(Boolean);
    const hasComparison =
      Boolean(challengeSummary.trim()) ||
      Boolean(solutionSummary.trim()) ||
      cleanedChallengePoints.length > 0 ||
      cleanedSolutionPoints.length > 0;

    const payload = {
      id: id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      title,
      category,
      client,
      duration,
      budget,
      color,
      live_url: liveUrl,
      github_url: githubUrl,
      description,
      long_description: longDescription || description,
      status,
      featured,
      technologies,
      features,
      results,
      comparison: hasComparison
        ? {
            challengeSummary: challengeSummary.trim(),
            challengePoints: cleanedChallengePoints,
            solutionSummary: solutionSummary.trim(),
            solutionPoints: cleanedSolutionPoints,
          }
        : null,
      images: images.length > 0 ? images : ['/images/cases/mediconsult-ui.jpg'],
    };

    try {
      const res = await fetchFromApi('/api/case-studies', {
        method: isEdit ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });

      if (res.success) {
        setSuccess('Case study saved cleanly.');
        setTimeout(() => router.push(ADMIN_ROUTES.caseStudies), 900);
      } else {
        setError(res.error || 'Failed to save case study.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while saving.');
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full bg-[#FAFBFD] border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB] transition-colors';
  const labelClass = 'text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider block';

  return (
    <form onSubmit={handleSubmit} className="space-y-8 pb-16">
      <AdminPageHeader
        eyebrow={isEdit ? 'Portfolio Studio · Edit' : 'Portfolio Studio · New'}
        title={isEdit ? 'Edit Case Study' : 'New Case Study'}
        subtitle="Document architecture outcomes, client metrics, and attach real visual proof from the App Gallery."
        backHref={ADMIN_ROUTES.caseStudies}
        backLabel="Back to Case Studies"
        actions={
          <>
            {isEdit && id && (
              <Link
                href={`/portfolio/${id}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Page</span>
              </Link>
            )}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold text-[#071124] cursor-pointer"
            >
              <option value="published">Published Live</option>
              <option value="draft">Internal Draft</option>
            </select>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>{saving ? 'Saving…' : 'Save Case Study'}</span>
            </button>
          </>
        }
      />

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-6">
          {/* General Information */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] border-b border-slate-100 pb-3">
              General Information
            </h2>

            <div className="space-y-1.5">
              <label className={labelClass}>Project Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. HaoSwipe: Enterprise Real Estate Platform"
                className={`${inputClass} text-sm font-bold`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className={labelClass}>Unique Slug / ID *</label>
                <input
                  type="text"
                  required
                  value={id}
                  disabled={isEdit}
                  onChange={(e) => setId(e.target.value)}
                  placeholder="haoswipe-real-estate"
                  className={`${inputClass} font-mono disabled:opacity-60`}
                />
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>Industry / Vertical *</label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Real Estate, FinTech, HealthTech"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Executive Summary *</label>
              <textarea
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Concise summary of the shipped platform..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Architecture &amp; Delivery Narrative (Markdown) *</label>
              <textarea
                rows={9}
                required
                value={longDescription}
                onChange={(e) => setLongDescription(e.target.value)}
                placeholder="Architectural challenges, database design, and measurable results..."
                className={`${inputClass} font-mono leading-relaxed`}
              />
            </div>
          </div>

          {/* Metrics */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#071124]">
                Delivered Metrics &amp; Benchmarks
              </h2>
              <button
                type="button"
                onClick={() =>
                  setResults([...results, { metric: 'KPI', value: '99%', description: 'Impact note' }])
                }
                className="text-xs font-bold text-[#0047AB] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Metric
              </button>
            </div>

            <div className="space-y-2.5">
              {results.map((res, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 p-3 rounded-xl bg-[#FAFBFD] border border-slate-200/80 items-center"
                >
                  <input
                    type="text"
                    value={res.metric}
                    onChange={(e) => {
                      const next = [...results];
                      next[idx].metric = e.target.value;
                      setResults(next);
                    }}
                    placeholder="Metric"
                    className="sm:col-span-4 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#071124]"
                  />
                  <input
                    type="text"
                    value={res.value}
                    onChange={(e) => {
                      const next = [...results];
                      next[idx].value = e.target.value;
                      setResults(next);
                    }}
                    placeholder="99.9%"
                    className="sm:col-span-3 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-mono font-bold text-emerald-700"
                  />
                  <input
                    type="text"
                    value={res.description}
                    onChange={(e) => {
                      const next = [...results];
                      next[idx].description = e.target.value;
                      setResults(next);
                    }}
                    placeholder="Explanation"
                    className="sm:col-span-4 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-600"
                  />
                  <button
                    type="button"
                    onClick={() => setResults(results.filter((_, i) => i !== idx))}
                    className="sm:col-span-1 text-slate-400 hover:text-rose-600 flex justify-end cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] border-b border-slate-100 pb-3">
              Delivered Features
            </h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
                placeholder="e.g. Idempotent M-Pesa STK Push reconciliation"
                className={inputClass}
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="px-4 py-2 rounded-xl bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold cursor-pointer shrink-0"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {features.map((feat, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAFBFD] text-xs text-[#071124] border border-slate-200/80"
                >
                  <span>{feat}</span>
                  <button
                    type="button"
                    onClick={() => setFeatures(features.filter((_, idx) => idx !== i))}
                    className="text-slate-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Challenge vs Solution */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#071124]">
                  Challenge vs. Engineered Solution
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Leave empty to synthesize from project metrics or customize both sections.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAutoPopulateComparison}
                className="text-xs font-bold text-[#0047AB] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" /> Auto-Generate
              </button>
            </div>

            {[
              {
                key: 'challenge',
                label: 'Legacy Challenge',
                icon: <Target className="w-4 h-4 text-rose-600" />,
                summary: challengeSummary,
                setSummary: setChallengeSummary,
                points: challengePoints,
                setPoints: setChallengePoints,
                input: challengePointInput,
                setInput: setChallengePointInput,
                placeholder: 'Manual spreadsheets or broken webhooks...',
              },
              {
                key: 'solution',
                label: 'Engineered Solution',
                icon: <Sparkles className="w-4 h-4 text-emerald-600" />,
                summary: solutionSummary,
                setSummary: setSolutionSummary,
                points: solutionPoints,
                setPoints: setSolutionPoints,
                input: solutionPointInput,
                setInput: setSolutionPointInput,
                placeholder: 'Automated reconciliation pipeline...',
              },
            ].map((panel) => (
              <div key={panel.key} className="p-4 rounded-xl bg-[#FAFBFD] border border-slate-200/80 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#071124]">
                  {panel.icon}
                  <span>{panel.label}</span>
                </div>
                <textarea
                  rows={2}
                  value={panel.summary}
                  onChange={(e) => panel.setSummary(e.target.value)}
                  placeholder="Overview summary..."
                  className={`${inputClass} bg-white resize-none`}
                />
                <div className="space-y-2">
                  {panel.points.map((pt, idx) => (
                    <div key={`${panel.key}-${idx}`} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={pt}
                        onChange={(e) => {
                          const next = [...panel.points];
                          next[idx] = e.target.value;
                          panel.setPoints(next);
                        }}
                        className={`${inputClass} bg-white py-1.5`}
                      />
                      <button
                        type="button"
                        onClick={() => panel.setPoints(panel.points.filter((_, i) => i !== idx))}
                        className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={panel.input}
                    onChange={(e) => panel.setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && panel.input.trim()) {
                        e.preventDefault();
                        panel.setPoints([...panel.points, panel.input.trim()]);
                        panel.setInput('');
                      }
                    }}
                    placeholder={panel.placeholder}
                    className={`${inputClass} bg-white`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (panel.input.trim()) {
                        panel.setPoints([...panel.points, panel.input.trim()]);
                        panel.setInput('');
                      }
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0047AB] text-xs font-bold text-[#071124] cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar (4 cols) */}
        <div className="xl:col-span-4 space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] border-b border-slate-100 pb-3">
              Client &amp; Delivery Specs
            </h3>

            <div className="space-y-1.5">
              <label className={labelClass}>Client Entity</label>
              <input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="e.g. HaoSwipe Properties Ltd"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className={labelClass}>Timeline</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label className={labelClass}>Tier</label>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className={labelClass}>Accent Color</label>
              <select value={color} onChange={(e) => setColor(e.target.value)} className={`${inputClass} cursor-pointer`}>
                <option value="blue">Cobalt Blue</option>
                <option value="emerald">Emerald</option>
                <option value="purple">Indigo / Purple</option>
                <option value="amber">Amber Gold</option>
                <option value="cyan">Cyan</option>
                <option value="red">Crimson</option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBFD] border border-slate-200/80 cursor-pointer">
              <input
                type="checkbox"
                checked={featured === 1}
                onChange={(e) => setFeatured(e.target.checked ? 1 : 0)}
                className="w-4 h-4 rounded border-slate-300 text-[#0047AB]"
              />
              <span className="text-xs font-semibold text-[#071124]">Feature on Homepage Showcase</span>
            </label>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] border-b border-slate-100 pb-3">
              Technologies Used
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTech())}
                placeholder="Next.js, Drizzle, M-Pesa..."
                className={inputClass}
              />
              <button
                type="button"
                onClick={handleAddTech}
                className="px-3.5 py-2 rounded-xl bg-[#071124] text-white text-xs font-bold cursor-pointer"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {technologies.map((tech, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAFBFD] text-[#071124] text-xs font-medium border border-slate-200"
                >
                  <span>{tech}</span>
                  <button
                    type="button"
                    onClick={() => setTechnologies(technologies.filter((_, idx) => idx !== i))}
                    className="text-slate-400 hover:text-rose-600 font-bold cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071124]">
                Case Study Visuals
              </h3>
              <button
                type="button"
                onClick={() => setGalleryOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0047AB] hover:underline cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5" /> Pick from Gallery
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                placeholder="/images/cases/..."
                className={`${inputClass} font-mono`}
              />
              <button
                type="button"
                onClick={handleAddImage}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0047AB] text-xs font-bold text-[#071124] cursor-pointer"
              >
                Add
              </button>
            </div>

            <div className="space-y-2">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-2 p-2 rounded-xl bg-[#FAFBFD] border border-slate-200/80"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <img src={img} alt="" className="w-10 h-7 rounded object-cover bg-[#050C1B] shrink-0" />
                    <span className="text-[11px] font-mono text-slate-600 truncate">{img}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                    className="text-slate-400 hover:text-rose-600 p-1 shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#071124] border-b border-slate-100 pb-3">
              External Links
            </h3>
            <div className="space-y-1.5">
              <label className={labelClass}>Live Production URL</label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://..."
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>GitHub Repository</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className={inputClass}
              />
            </div>
          </div>
        </div>
      </div>

      <MediaPickerModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onSelect={handleGallerySelect}
        targetLabel="Case Study Gallery"
        defaultCategory="Case Studies & UI"
        confirmLabel="Attach to Case Study"
      />
    </form>
  );
}
