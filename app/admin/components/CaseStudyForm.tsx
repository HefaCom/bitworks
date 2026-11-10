// app/admin/components/CaseStudyForm.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Save, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  ExternalLink,
  Layers,
  Sparkles,
  Target,
  Eye,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';
import {
  ProjectComparison,
  parseProjectComparison,
  resolveProjectComparison
} from '@/app/data/projects';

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
  const [longDescription, setLongDescription] = useState(initialData?.long_description || initialData?.longDescription || '');
  const [status, setStatus] = useState(initialData?.status || 'published');
  const [featured, setFeatured] = useState(initialData?.featured ? 1 : 0);

  // Arrays
  const initialTechnologies = parseArrayField<string>(initialData?.technologies);
  const initialFeatures = parseArrayField<string>(initialData?.features);
  const initialImages = parseArrayField<string>(initialData?.images);
  const initialResults = parseArrayField<ResultMetric>(initialData?.results, [
    { metric: 'Uptime Reliability', value: '99.98%', description: 'Fault-tolerant multi-region deployment' },
    { metric: 'Transaction Speed', value: '<450ms', description: 'Real-time webhook reconciliation' }
  ]);

  const [techInput, setTechInput] = useState('');
  const [technologies, setTechnologies] = useState<string[]>(initialTechnologies);

  const [featureInput, setFeatureInput] = useState('');
  const [features, setFeatures] = useState<string[]>(initialFeatures);

  const [imageInput, setImageInput] = useState('');
  const [images, setImages] = useState<string[]>(initialImages);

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

  // Auto-generate slug from title if not set
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEdit && !id) {
      setId(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
  };

  const handleAddTech = (e: React.KeyboardEvent | React.MouseEvent) => {
    if (techInput.trim()) {
      setTechnologies([...technologies, techInput.trim()]);
      setTechInput('');
    }
  };

  const handleRemoveTech = (index: number) => {
    setTechnologies(technologies.filter((_, i) => i !== index));
  };

  const handleAddFeature = () => {
    if (featureInput.trim()) {
      setFeatures([...features, featureInput.trim()]);
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleAddImage = () => {
    if (imageInput.trim()) {
      setImages([...images, imageInput.trim()]);
      setImageInput('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleAddMetric = () => {
    setResults([...results, { metric: 'New KPI', value: '99%', description: 'Metric explanation' }]);
  };

  const handleUpdateMetric = (index: number, field: keyof ResultMetric, val: string) => {
    const next = [...results];
    next[index][field] = val;
    setResults(next);
  };

  const handleRemoveMetric = (index: number) => {
    setResults(results.filter((_, i) => i !== index));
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
      setError('Title is required');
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
      images: images.length > 0 ? images : ['https://placehold.co/800x450.png']
    };

    try {
      const endpoint = '/api/case-studies';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetchFromApi(endpoint, {
        method,
        body: JSON.stringify(payload)
      });

      if (res.success) {
        setSuccess('Case study saved successfully!');
        setTimeout(() => {
          router.push('/admin/case-studies');
        }, 1200);
      } else {
        setError(res.error || 'Failed to save case study');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while saving');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl mx-auto text-admin-text pb-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-admin-border pb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/case-studies"
            className="p-2 rounded-xl bg-admin-input text-admin-muted hover:text-admin-white transition-colors border border-admin-border"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-admin-white">
              {isEdit ? 'Edit Case Study' : 'Compose New Case Study'}
            </h1>
            <p className="text-xs text-admin-muted mt-0.5">Manage live proof points and technical architectures.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-admin-input border border-admin-border text-xs font-bold text-admin-white rounded-xl px-3 py-2 focus:outline-none focus:border-admin-accent"
          >
            <option value="published">Published Live</option>
            <option value="draft">Internal Draft</option>
          </select>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-admin-accent hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Case Study'}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 shrink-0" />
          {success}
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Core Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-admin-panel border border-admin-border p-6 rounded-2xl space-y-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-admin-white border-b border-admin-border pb-3">
              General Information
            </h2>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-admin-muted block">Project Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. HaoSwipe: Elite Real Estate Platform"
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-sm text-admin-white focus:outline-none focus:border-admin-accent transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-admin-muted block">Unique Slug / ID *</label>
                <input
                  type="text"
                  required
                  value={id}
                  disabled={isEdit}
                  onChange={(e) => setId(e.target.value)}
                  placeholder="haoswipe-real-estate"
                  className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2 text-xs text-admin-white font-mono focus:outline-none focus:border-admin-accent transition-all disabled:opacity-60"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-admin-muted block">Industry / Category *</label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Real Estate, FinTech, HealthTech"
                  className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-admin-muted block">Executive Summary (Short Description) *</label>
              <textarea
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="A high-level 2-sentence overview of the delivered solution..."
                className="w-full bg-admin-input border border-admin-border rounded-xl px-4 py-2.5 text-xs text-admin-white focus:outline-none focus:border-admin-accent transition-all resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-admin-muted block">In-Depth Case Study Narrative (Markdown Supported) *</label>
              <textarea
                rows={10}
                required
                value={longDescription}
                onChange={(e) => setLongDescription(e.target.value)}
                placeholder="Describe the architectural challenge, engineering solution, database design, and business impact..."
                className="w-full bg-admin-input border border-admin-border rounded-xl p-4 text-xs font-mono text-admin-white focus:outline-none focus:border-admin-accent transition-all leading-relaxed"
              />
            </div>
          </div>

          {/* Key Metrics & Results */}
          <div className="bg-admin-panel border border-admin-border p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-admin-border pb-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-admin-white">
                Delivered Metrics & Benchmarks
              </h2>
              <button
                type="button"
                onClick={handleAddMetric}
                className="text-xs font-bold text-admin-accent hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Metric
              </button>
            </div>

            <div className="space-y-3">
              {results.map((res, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-admin-input p-3 rounded-xl border border-admin-border">
                  <input
                    type="text"
                    value={res.metric}
                    onChange={(e) => handleUpdateMetric(idx, 'metric', e.target.value)}
                    placeholder="Metric Label"
                    className="flex-1 bg-transparent text-xs font-bold text-admin-white focus:outline-none"
                  />
                  <input
                    type="text"
                    value={res.value}
                    onChange={(e) => handleUpdateMetric(idx, 'value', e.target.value)}
                    placeholder="e.g. 99.98% or <300ms"
                    className="w-28 bg-transparent text-xs font-mono font-bold text-emerald-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={res.description}
                    onChange={(e) => handleUpdateMetric(idx, 'description', e.target.value)}
                    placeholder="Explanation..."
                    className="flex-1 bg-transparent text-xs text-admin-muted focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveMetric(idx)}
                    className="text-admin-muted hover:text-red-400 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="bg-admin-panel border border-admin-border p-6 rounded-2xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-admin-white border-b border-admin-border pb-3">
              System Features & Deliverables
            </h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
                placeholder="e.g. Automated M-Pesa webhook reconciliation with idempotency"
                className="flex-1 bg-admin-input border border-admin-border rounded-xl px-4 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="px-4 py-2 bg-admin-input hover:bg-admin-border text-admin-white rounded-xl text-xs font-bold border border-admin-border cursor-pointer"
              >
                Add
              </button>
            </div>

            <div className="space-y-2">
              {features.map((feat, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-admin-input/50 text-xs text-admin-text border border-admin-border">
                  <span>{feat}</span>
                  <button type="button" onClick={() => handleRemoveFeature(i)} className="text-admin-muted hover:text-red-400">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Operational Challenge vs. Engineered Solution */}
          <div className="bg-admin-panel border border-admin-border p-6 rounded-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-admin-border pb-3">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-admin-white">
                  Operational Challenge vs. Engineered Solution
                </h2>
                <p className="text-[11px] text-admin-muted mt-0.5">
                  Leave empty to auto-generate tailored points from category, features &amp; metrics, or customize for Cloudflare D1.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAutoPopulateComparison}
                className="text-xs font-bold text-admin-accent hover:underline flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Auto-Generate From Details
              </button>
            </div>

            {[
              {
                key: 'challenge',
                label: 'The Legacy Challenge & Operational Friction',
                icon: <Target className="w-4 h-4 text-red-400" />,
                summaryLabel: 'Challenge Intro Summary',
                summaryPlaceholder: 'Prior to BitWorks’ intervention, client operations relied on...',
                summary: challengeSummary,
                setSummary: setChallengeSummary,
                pointsLabel: 'Challenge Bullet Points',
                points: challengePoints,
                setPoints: setChallengePoints,
                input: challengePointInput,
                setInput: setChallengePointInput,
                pointPlaceholder: 'e.g. Manual, paper-heavy coordination delaying client turnaround...',
                badgeSymbol: '✕',
                badgeClass: 'text-red-400',
              },
              {
                key: 'solution',
                label: 'The BitWorks Architectural Solution',
                icon: <Sparkles className="w-4 h-4 text-emerald-400" />,
                summaryLabel: 'Solution Intro Summary',
                summaryPlaceholder: 'BitWorks engineered a high-velocity platform designed for...',
                summary: solutionSummary,
                setSummary: setSolutionSummary,
                pointsLabel: 'Solution Bullet Points',
                points: solutionPoints,
                setPoints: setSolutionPoints,
                input: solutionPointInput,
                setInput: setSolutionPointInput,
                pointPlaceholder: 'e.g. Automated workflow pipelines reducing manual processing by 60%...',
                badgeSymbol: '✓',
                badgeClass: 'text-emerald-400',
              },
            ].map((panel) => (
              <div key={panel.key} className="space-y-3 p-4 rounded-xl bg-admin-input/40 border border-admin-border">
                <div className="flex items-center gap-2 text-xs font-bold text-admin-white">
                  {panel.icon}
                  <span>{panel.label}</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-admin-muted block">{panel.summaryLabel}</label>
                  <textarea
                    rows={3}
                    value={panel.summary}
                    onChange={(e) => panel.setSummary(e.target.value)}
                    placeholder={panel.summaryPlaceholder}
                    className="w-full bg-admin-input border border-admin-border rounded-xl px-3.5 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-admin-muted block">{panel.pointsLabel}</label>
                  <div className="space-y-2">
                    {panel.points.map((pt, idx) => (
                      <div key={`${panel.key}-pt-${idx}`} className="flex items-center gap-2">
                        <span className={`text-xs font-bold shrink-0 ${panel.badgeClass}`}>{panel.badgeSymbol}</span>
                        <input
                          type="text"
                          value={pt}
                          onChange={(e) => {
                            const next = [...panel.points];
                            next[idx] = e.target.value;
                            panel.setPoints(next);
                          }}
                          className="flex-1 bg-admin-input border border-admin-border rounded-lg px-3 py-1.5 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
                        />
                        <button
                          type="button"
                          onClick={() => panel.setPoints(panel.points.filter((_, i) => i !== idx))}
                          className="text-admin-muted hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-1">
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
                      placeholder={panel.pointPlaceholder}
                      className="flex-1 bg-admin-input border border-admin-border rounded-xl px-3.5 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (panel.input.trim()) {
                          panel.setPoints([...panel.points, panel.input.trim()]);
                          panel.setInput('');
                        }
                      }}
                      className="px-3.5 py-2 bg-admin-input hover:bg-admin-border text-admin-white rounded-xl text-xs font-bold border border-admin-border cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Metadata, Tech Stack, URLs, Gallery */}
        <div className="space-y-6">
          {/* Metadata Block */}
          <div className="bg-admin-panel border border-admin-border p-6 rounded-2xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-admin-white border-b border-admin-border pb-3">
              Client & Project Details
            </h2>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-admin-muted block">Client Entity</label>
              <input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="e.g. HaoSwipe Properties Ltd"
                className="w-full bg-admin-input border border-admin-border rounded-xl px-3 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-admin-muted block">Development Timeline</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g. 10 Weeks"
                className="w-full bg-admin-input border border-admin-border rounded-xl px-3 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-admin-muted block">Budget Scope</label>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="e.g. Enterprise Tier"
                className="w-full bg-admin-input border border-admin-border rounded-xl px-3 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-admin-muted block">Brand Accent Color</label>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full bg-admin-input border border-admin-border rounded-xl px-3 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
              >
                <option value="blue">Blue</option>
                <option value="emerald">Emerald</option>
                <option value="purple">Purple</option>
                <option value="amber">Amber</option>
                <option value="cyan">Cyan</option>
                <option value="red">Red</option>
              </select>
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-admin-white">
                <input
                  type="checkbox"
                  checked={featured === 1}
                  onChange={(e) => setFeatured(e.target.checked ? 1 : 0)}
                  className="rounded border-admin-border text-admin-accent focus:ring-0"
                />
                Feature in Homepage & Case Study Showcase
              </label>
            </div>
          </div>

          {/* Technologies Stack */}
          <div className="bg-admin-panel border border-admin-border p-6 rounded-2xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-admin-white border-b border-admin-border pb-3">
              Technologies & Skills
            </h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTech(e))}
                placeholder="e.g. Next.js, Redis, PostgreSQL"
                className="flex-1 bg-admin-input border border-admin-border rounded-xl px-3 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
              />
              <button
                type="button"
                onClick={handleAddTech}
                className="px-3 py-2 bg-admin-input hover:bg-admin-border text-admin-white rounded-xl text-xs font-bold border border-admin-border cursor-pointer"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {technologies.map((tech, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-admin-input text-admin-white text-xs border border-admin-border"
                >
                  <span>{tech}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTech(i)}
                    className="text-admin-muted hover:text-red-400 font-bold"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Links & Repository */}
          <div className="bg-admin-panel border border-admin-border p-6 rounded-2xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-admin-white border-b border-admin-border pb-3">
              Live Links
            </h2>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-admin-muted block">Live Production URL</label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full bg-admin-input border border-admin-border rounded-xl px-3 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-admin-muted block">GitHub / Source Repository</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full bg-admin-input border border-admin-border rounded-xl px-3 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
              />
            </div>
          </div>

          {/* Image Gallery */}
          <div className="bg-admin-panel border border-admin-border p-6 rounded-2xl space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-admin-white border-b border-admin-border pb-3">
              Screenshot & Media URLs
            </h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                placeholder="/images/example.png or https://..."
                className="flex-1 bg-admin-input border border-admin-border rounded-xl px-3 py-2 text-xs text-admin-white focus:outline-none focus:border-admin-accent"
              />
              <button
                type="button"
                onClick={handleAddImage}
                className="px-3 py-2 bg-admin-input hover:bg-admin-border text-admin-white rounded-xl text-xs font-bold border border-admin-border cursor-pointer"
              >
                Add
              </button>
            </div>

            <div className="space-y-2">
              {images.map((img, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-admin-input/50 text-xs text-admin-muted border border-admin-border font-mono truncate">
                  <span className="truncate">{img}</span>
                  <button type="button" onClick={() => handleRemoveImage(i)} className="text-admin-muted hover:text-red-400 shrink-0 ml-2">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
