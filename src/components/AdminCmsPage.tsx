import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  Save,
  Trash2,
  UploadCloud,
  Car,
  FileText,
  AlertCircle,
  ChevronDown,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import type { FleetCatalogRecord } from '../data/fleet';
import { getFleetCatalog } from '../data/fleet';
import { getBlogs, type BlogPost } from '../data/blogs';
import generatedBlogs from '../data/generated-blogs.json';

const REPO_OWNER = 'ginanjarnugroho';
const REPO_NAME = 'haice-medan-compro';
const BRANCH = 'main';

const ASSET_OPTIONS = [
  { label: 'Hiace Premio Luxury', path: '/assets/card-hiace-lux.webp' },
  { label: 'Hiace Commuter Executive', path: '/assets/card-hiace-commuter.webp' },
  { label: 'Hiace Premio Standard', path: '/assets/hero-hiace.webp' },
  { label: 'Mini Bus / Isuzu Elf', path: '/assets/card-minibus.webp' },
  { label: 'Big Bus SHD Luxury', path: '/assets/card-bigbus.webp' },
  { label: 'Toyota Alphard VIP', path: '/assets/hero-premium.webp' },
  { label: 'Mercedes-Benz S-Class', path: '/assets/card-luxury-sedan.webp' },
];

function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function utf8ToBase64(str: string) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

function base64ToUtf8(b64: string) {
  const bin = atob(b64.replace(/\n/g, ''));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

async function verifyRepoWriteAccess(token: string) {
  const res = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
    },
  });
  if (!res.ok) return false;
  const repo = await res.json();
  return Boolean(repo?.permissions?.push || repo?.permissions?.admin);
}

async function githubGetFile(token: string, filePath: string) {
  const res = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${filePath}?ref=${BRANCH}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
    },
  });
  if (!res.ok) throw new Error(`GitHub GET ${filePath} failed (${res.status})`);
  const data = await res.json();
  return { sha: data.sha as string, content: base64ToUtf8(data.content as string) };
}

async function githubPutFile(token: string, filePath: string, content: string, message: string, sha?: string) {
  const res = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${filePath}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      content: utf8ToBase64(content),
      branch: BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`GitHub PUT ${filePath} failed (${res.status}): ${err}`);
  }
  return res.json();
}

export default function AdminCmsPage({ onBackHome }: { onBackHome: () => void }) {
  const [tokenInput, setTokenInput] = useState('');
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authChecking, setAuthChecking] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [tab, setTab] = useState<'fleet' | 'blog'>('fleet');
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Fleet State
  const [fleetList, setFleetList] = useState<FleetCatalogRecord[]>(() => getFleetCatalog());
  const [fleetDirty, setFleetDirty] = useState(false);
  const [editingFleetIdx, setEditingFleetIdx] = useState<number | null>(null);
  const [fleetForm, setFleetForm] = useState<FleetCatalogRecord>({
    id: 0,
    slug: '',
    group: 'Hiace',
    category: 'Hiace VIP',
    name: '',
    seatsEn: '10 Seats',
    seatsId: '10 Kursi',
    maxPax: 10,
    areaEn: '10 Seats · Medan & Toba',
    areaId: '10 Kursi · Medan & Toba',
    price: 'Rp 1.750.000',
    priceNum: 1750000,
    cabinEn: 'Reclining Captain Seats',
    cabinId: 'Captain Seat Nyaman',
    img: '/assets/card-hiace-lux.webp',
    descEn: '',
    descId: '',
  });

  // Blog State
  const [customBlogs, setCustomBlogs] = useState<{ en: BlogPost[]; id: BlogPost[] }>(() => ({
    en: (generatedBlogs.en || []) as BlogPost[],
    id: (generatedBlogs.id || []) as BlogPost[],
  }));
  const [blogLang, setBlogLang] = useState<'id' | 'en'>('id');
  const [editingBlogSlug, setEditingBlogSlug] = useState<string | null>(null);
  const [showAdvancedSeo, setShowAdvancedSeo] = useState(false);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogSlug, setBlogSlug] = useState('');
  const [blogMetaTitle, setBlogMetaTitle] = useState('');
  const [blogMetaDesc, setBlogMetaDesc] = useState('');
  const [blogCategory, setBlogCategory] = useState('Panduan Wisata');
  const [blogKeyword, setBlogKeyword] = useState('');
  const [blogImg, setBlogImg] = useState('/assets/card-hiace-lux.webp');
  const [blogExcerpt, setBlogExcerpt] = useState('');
  const [blogTldr, setBlogTldr] = useState('');
  const [blogSections, setBlogSections] = useState([{ heading: '', body: '', linkToSlug: '', linkLabel: '' }]);
  const [blogFaqs, setBlogFaqs] = useState([{ q: '', a: '' }]);
  const [blogRecUnitId, setBlogRecUnitId] = useState(0);

  const allExistingPosts = getBlogs(blogLang);

  // Auto-verify saved token on mount
  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('haice_gh_token') : null;
    if (!saved) return;
    setAuthChecking(true);
    verifyRepoWriteAccess(saved)
      .then((ok) => {
        if (ok) setAuthToken(saved);
        else localStorage.removeItem('haice_gh_token');
      })
      .finally(() => setAuthChecking(false));
  }, []);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = tokenInput.trim();
    if (!clean) return;
    setAuthChecking(true);
    setAuthError(null);
    try {
      const ok = await verifyRepoWriteAccess(clean);
      if (!ok) {
        setAuthError('Token tidak valid atau tidak memiliki izin Write/Push ke repository haice-medan-compro.');
        return;
      }
      localStorage.setItem('haice_gh_token', clean);
      setAuthToken(clean);
      setTokenInput('');
    } catch {
      setAuthError('Gagal memverifikasi token ke GitHub.');
    } finally {
      setAuthChecking(false);
    }
  };

  const handleLock = () => {
    localStorage.removeItem('haice_gh_token');
    setAuthToken(null);
  };

  // --- AUTH GATE: Hide all CMS controls until verified ---
  if (!authToken) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#1d1a1c] flex flex-col">
        <header className="border-b border-black/10 bg-[#FAF9F6]">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-2.5">
              <BrandLogo size={28} />
              <span className="text-sm font-bold">Haice Medan Studio</span>
            </div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-1.5 text-xs font-semibold hover:bg-black/5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Website</span>
            </a>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center p-4">
          <form onSubmit={handleUnlock} className="w-full max-w-md rounded-3xl border border-[#e6c7b4] bg-white p-7 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#FFF5EE] text-[#8C431C] flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-serif-display text-2xl leading-tight">Owner Access Required</h1>
                <p className="text-xs text-[#5c5156] mt-0.5">Masukkan GitHub Token untuk mengelola armada & blog.</p>
              </div>
            </div>

            {authError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5c5156] mb-1.5">
                GitHub Access Token (Contents: Read & Write)
              </label>
              <input
                type="password"
                required
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="github_pat_... atau ghp_..."
                className="w-full h-11 px-3.5 rounded-xl border border-black/15 bg-[#FAF9F6] text-xs font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={authChecking}
              className="w-full h-11 rounded-full bg-[#1d1a1c] hover:bg-[#f39419] text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
            >
              <KeyRound className="w-4 h-4" />
              <span>{authChecking ? 'Memverifikasi...' : 'Verifikasi & Buka Studio'}</span>
            </button>
          </form>
        </main>
      </div>
    );
  }

  const resetFleetForm = () => {
    setEditingFleetIdx(null);
    setFleetForm({
      id: 0,
      slug: '',
      group: 'Hiace',
      category: 'Hiace VIP',
      name: '',
      seatsEn: '10 Seats',
      seatsId: '10 Kursi',
      maxPax: 10,
      areaEn: '10 Seats · Medan & Toba',
      areaId: '10 Kursi · Medan & Toba',
      price: 'Rp 1.750.000',
      priceNum: 1750000,
      cabinEn: 'Reclining Captain Seats',
      cabinId: 'Captain Seat Nyaman',
      img: '/assets/card-hiace-lux.webp',
      descEn: '',
      descId: '',
    });
  };

  const handleSaveFleetForm = () => {
    if (!fleetForm.name.trim()) {
      setStatusMsg({ type: 'err', text: 'Nama armada wajib diisi.' });
      return;
    }
    const cleanSlug = fleetForm.slug.trim() || slugify(fleetForm.name);
    const formattedPrice = 'Rp ' + Number(fleetForm.priceNum || 0).toLocaleString('id-ID');
    const nextItem: FleetCatalogRecord = {
      ...fleetForm,
      slug: cleanSlug,
      price: formattedPrice,
      areaId: `${fleetForm.seatsId} · Medan & Sumut`,
      areaEn: `${fleetForm.seatsEn} · Medan & Toba`,
      descEn: fleetForm.descEn || fleetForm.descId,
      cabinEn: fleetForm.cabinEn || fleetForm.cabinId,
    };

    if (editingFleetIdx !== null) {
      const next = [...fleetList];
      next[editingFleetIdx] = nextItem;
      setFleetList(next);
      setStatusMsg({ type: 'ok', text: `Unit "${nextItem.name}" diperbarui. Klik "Simpan & Live ke Hosting" untuk publish.` });
    } else {
      const nextId = fleetList.length ? Math.max(...fleetList.map((f) => f.id)) + 1 : 0;
      setFleetList([...fleetList, { ...nextItem, id: nextId }]);
      setStatusMsg({ type: 'ok', text: `Unit baru "${nextItem.name}" ditambahkan. Klik "Simpan & Live ke Hosting" untuk publish.` });
    }
    setFleetDirty(true);
    resetFleetForm();
  };

  const publishFleetToGithub = async () => {
    setBusy(true);
    setStatusMsg(null);
    try {
      const remote = await githubGetFile(authToken, 'src/data/fleet-catalog.json');
      await githubPutFile(
        authToken,
        'src/data/fleet-catalog.json',
        JSON.stringify(fleetList, null, 2) + '\n',
        'cms(fleet): update vehicle catalog & pricing from /admin',
        remote.sha,
      );
      setFleetDirty(false);
      setStatusMsg({
        type: 'ok',
        text: 'Berhasil! Katalog armada sudah tersimpan di GitHub dan sedang otomatis deploy ke cPanel (~1 menit).',
      });
    } catch (err) {
      setStatusMsg({ type: 'err', text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const resetBlogForm = () => {
    setEditingBlogSlug(null);
    setBlogTitle('');
    setBlogSlug('');
    setBlogMetaTitle('');
    setBlogMetaDesc('');
    setBlogKeyword('');
    setBlogExcerpt('');
    setBlogTldr('');
    setBlogSections([{ heading: '', body: '', linkToSlug: '', linkLabel: '' }]);
    setBlogFaqs([{ q: '', a: '' }]);
  };

  const loadBlogForEdit = (post: BlogPost) => {
    setEditingBlogSlug(post.slug);
    setBlogTitle(post.title);
    setBlogSlug(post.slug);
    setBlogMetaTitle(post.metaTitle);
    setBlogMetaDesc(post.metaDesc);
    setBlogCategory(post.category);
    setBlogKeyword(post.keyword);
    setBlogImg(post.img);
    setBlogExcerpt(post.excerpt);
    setBlogTldr(post.tldr);
    setBlogRecUnitId(post.recommendedUnitId);
    setBlogSections(
      post.sections.length
        ? post.sections.map((s) => ({
            heading: s.heading,
            body: s.body,
            linkToSlug: s.linkToSlug || '',
            linkLabel: s.linkLabel || '',
          }))
        : [{ heading: '', body: '', linkToSlug: '', linkLabel: '' }],
    );
    setBlogFaqs(post.faqs.length ? post.faqs : [{ q: '', a: '' }]);
  };

  const publishBlogChangesToGithub = async (updatedBlogs: { en: BlogPost[]; id: BlogPost[] }, commitMsg: string, newUrlToAdd?: string) => {
    const remoteBlogs = await githubGetFile(authToken, 'src/data/generated-blogs.json');
    await githubPutFile(
      authToken,
      'src/data/generated-blogs.json',
      JSON.stringify(updatedBlogs, null, 2) + '\n',
      commitMsg,
      remoteBlogs.sha,
    );
    if (newUrlToAdd) {
      const remoteSitemap = await githubGetFile(authToken, 'public/sitemap.xml');
      const today = new Date().toISOString().slice(0, 10);
      if (!remoteSitemap.content.includes(newUrlToAdd)) {
        const block = `\n  <url>\n    <loc>${newUrlToAdd}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>\n</urlset>`;
        await githubPutFile(
          authToken,
          'public/sitemap.xml',
          remoteSitemap.content.replace('</urlset>', block),
          `cms(sitemap): add ${newUrlToAdd}`,
          remoteSitemap.sha,
        );
      }
    }
  };

  const handlePublishBlog = async () => {
    if (!blogTitle.trim() || !blogSections[0]?.body.trim()) {
      setStatusMsg({ type: 'err', text: 'Judul artikel dan minimal 1 paragraf isi wajib diisi.' });
      return;
    }
    setBusy(true);
    setStatusMsg(null);
    try {
      const today = new Date().toISOString().slice(0, 10);
      const cleanSlug = blogSlug.trim() || slugify(blogTitle);
      const recUnit = fleetList.find((f) => f.id === blogRecUnitId) || fleetList[0];
      const firstBody = blogSections[0].body.trim();
      const autoSummary = firstBody.slice(0, 148).trim() + (firstBody.length > 148 ? '...' : '');

      const postObj: BlogPost = {
        slug: cleanSlug,
        title: blogTitle.trim(),
        metaTitle: (blogMetaTitle.trim() || blogTitle.trim()).slice(0, 58),
        metaDesc: (blogMetaDesc.trim() || blogExcerpt.trim() || autoSummary).slice(0, 155),
        keyword: blogKeyword.trim() || cleanSlug.replace(/-/g, ' '),
        category: blogCategory,
        readTime: blogLang === 'en' ? '5 min read' : '5 mnt baca',
        date: today,
        authorName: 'Rizal Nasution',
        authorRole: blogLang === 'en' ? 'Senior Route Coordinator, Haice Medan' : 'Koordinator Rute Senior, Haice Medan',
        img: blogImg,
        excerpt: blogExcerpt.trim() || autoSummary,
        tldr: blogTldr.trim() || autoSummary,
        keyTakeaways: blogSections.filter((s) => s.heading.trim()).slice(0, 3).map((s) => s.heading.trim()),
        sections: blogSections
          .filter((s) => s.body.trim())
          .map((s, idx) => ({
            heading: s.heading.trim() || (idx === 0 ? blogTitle.trim() : `Bagian ${idx + 1}`),
            body: s.body.trim(),
            ...(s.linkToSlug ? { linkToSlug: s.linkToSlug, linkLabel: s.linkLabel || undefined } : {}),
          })),
        faqs: blogFaqs.filter((f) => f.q.trim() && f.a.trim()),
        relatedSlugs: allExistingPosts.filter((p) => p.slug !== cleanSlug).slice(0, 2).map((p) => p.slug),
        recommendedUnitId: recUnit.id,
        recommendedUnitName: recUnit.name,
      };

      const remoteBlogs = await githubGetFile(authToken, 'src/data/generated-blogs.json');
      const parsed = JSON.parse(remoteBlogs.content) as { en: BlogPost[]; id: BlogPost[] };
      const list = parsed[blogLang];
      const existingIdx = editingBlogSlug ? list.findIndex((b) => b.slug === editingBlogSlug) : -1;
      if (existingIdx >= 0) {
        list[existingIdx] = postObj;
      } else {
        list.unshift(postObj);
      }

      const pageUrl = blogLang === 'en' ? `https://hiacemedan.com/blog/${cleanSlug}` : `https://hiacemedan.com/id/blog/${cleanSlug}`;
      await publishBlogChangesToGithub(parsed, `cms(blog): ${existingIdx >= 0 ? 'update' : 'publish'} "${postObj.title}"`, pageUrl);

      setCustomBlogs(parsed);
      resetBlogForm();
      setStatusMsg({
        type: 'ok',
        text: `Artikel "${postObj.title}" berhasil dipublish! Otomatis masuk sitemap.xml & deploy ke cPanel (~1 menit).`,
      });
    } catch (err) {
      setStatusMsg({ type: 'err', text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteBlog = async (slugToDelete: string) => {
    if (!window.confirm(`Yakin ingin menghapus artikel "${slugToDelete}" secara permanen?`)) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      const remoteBlogs = await githubGetFile(authToken, 'src/data/generated-blogs.json');
      const parsed = JSON.parse(remoteBlogs.content) as { en: BlogPost[]; id: BlogPost[] };
      parsed[blogLang] = parsed[blogLang].filter((b) => b.slug !== slugToDelete);
      await publishBlogChangesToGithub(parsed, `cms(blog): delete "${slugToDelete}" (${blogLang})`);
      setCustomBlogs(parsed);
      if (editingBlogSlug === slugToDelete) resetBlogForm();
      setStatusMsg({ type: 'ok', text: `Artikel "${slugToDelete}" dihapus dan perubahan sedang di-deploy.` });
    } catch (err) {
      setStatusMsg({ type: 'err', text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1d1a1c]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo size={30} />
            <div>
              <div className="text-sm font-bold tracking-tight">Haice Medan Studio</div>
              <div className="text-[11px] text-[#5c5156]">Verified Owner Session</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5c5156] hover:text-black cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Kunci Studio</span>
            </button>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1a1c] text-white px-4 py-1.5 text-xs font-semibold hover:bg-[#f39419] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Website</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-7 sm:px-6 space-y-6">
        {statusMsg && (
          <div
            className={`rounded-2xl border p-4 text-sm flex items-center gap-2.5 ${
              statusMsg.type === 'ok'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            {statusMsg.type === 'ok' ? <Check className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab('fleet')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                tab === 'fleet' ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white text-[#5c5156] border-black/15'
              }`}
            >
              <Car className="w-4 h-4" />
              <span>Kelola Armada ({fleetList.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('blog')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                tab === 'blog' ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white text-[#5c5156] border-black/15'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Kelola Blog ({customBlogs.en.length + customBlogs.id.length})</span>
            </button>
          </div>
        </div>

        {/* TAB 1: FLEET CATALOG */}
        {tab === 'fleet' && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_410px] gap-6 items-start">
            <div className="rounded-2xl border border-black/10 bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-black/10 flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif-display text-xl">Daftar Armada Aktif</h2>
                  {fleetDirty && <span className="text-[11px] font-semibold text-[#f39419]">Ada perubahan belum di-publish</span>}
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={publishFleetToGithub}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer disabled:opacity-50 ${
                    fleetDirty ? 'bg-[#f39419] text-white shadow-md' : 'bg-[#1d1a1c] text-white hover:bg-[#f39419]'
                  }`}
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>{busy ? 'Menyimpan...' : 'Simpan & Live ke Hosting'}</span>
                </button>
              </div>
              <div className="divide-y divide-black/8">
                {fleetList.map((u, idx) => (
                  <div key={u.id} className="p-4 flex items-center justify-between gap-4 hover:bg-[#FAF9F6]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img src={u.img} alt={u.name} className="w-16 h-12 rounded-lg object-cover shrink-0 bg-black/5" />
                      <div className="min-w-0">
                        <div className="text-[11px] uppercase tracking-wider text-[#8a7f83]">{u.group} · {u.seatsId}</div>
                        <div className="font-semibold text-sm truncate">{u.name}</div>
                        <div className="text-xs font-bold text-[#8C431C]">{u.price}/hari</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingFleetIdx(idx);
                          setFleetForm(u);
                        }}
                        className="px-3 py-1.5 rounded-full border border-black/15 text-xs font-semibold hover:bg-black/5 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!window.confirm(`Yakin ingin menghapus unit "${u.name}"?`)) return;
                          setFleetList(fleetList.filter((_, i) => i !== idx));
                          setFleetDirty(true);
                          setStatusMsg({ type: 'ok', text: `"${u.name}" dihapus. Klik "Simpan & Live ke Hosting" untuk publish.` });
                        }}
                        aria-label="Hapus"
                        className="p-2 rounded-full text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-5 space-y-3.5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/8">
                <img src={fleetForm.img} alt="" className="w-14 h-10 rounded-lg object-cover bg-black/5" />
                <div>
                  <h3 className="font-serif-display text-xl leading-tight">
                    {editingFleetIdx !== null ? `Edit: ${fleetForm.name}` : 'Tambah Armada Baru'}
                  </h3>
                  <div className="text-[11px] text-[#5c5156]">
                    Preview harga: <strong className="text-[#8C431C]">Rp {Number(fleetForm.priceNum || 0).toLocaleString('id-ID')}/hari</strong>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Nama Unit</label>
                  <input
                    value={fleetForm.name}
                    onChange={(e) => setFleetForm({ ...fleetForm, name: e.target.value, slug: editingFleetIdx === null ? slugify(e.target.value) : fleetForm.slug })}
                    placeholder="Contoh: Hiace Premio Executive 10 Seat"
                    className="mt-1 w-full h-9 px-3 rounded-xl border border-black/15 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Grup</label>
                  <select
                    value={fleetForm.group}
                    onChange={(e) => setFleetForm({ ...fleetForm, group: e.target.value as FleetCatalogRecord['group'] })}
                    className="mt-1 w-full h-9 px-2.5 rounded-xl border border-black/15 text-xs bg-white"
                  >
                    <option value="Hiace">Hiace</option>
                    <option value="Mini Bus">Mini Bus</option>
                    <option value="Bus Gedek">Bus Gedek</option>
                    <option value="Mobil Premium">Mobil Premium</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Tarif / Hari (Rp)</label>
                  <input
                    type="number"
                    value={fleetForm.priceNum}
                    onChange={(e) => setFleetForm({ ...fleetForm, priceNum: Number(e.target.value) })}
                    className="mt-1 w-full h-9 px-3 rounded-xl border border-black/15 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Kapasitas Kursi (ID)</label>
                  <input
                    value={fleetForm.seatsId}
                    onChange={(e) => setFleetForm({ ...fleetForm, seatsId: e.target.value })}
                    className="mt-1 w-full h-9 px-3 rounded-xl border border-black/15 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Max Penumpang</label>
                  <input
                    type="number"
                    value={fleetForm.maxPax}
                    onChange={(e) => setFleetForm({ ...fleetForm, maxPax: Number(e.target.value) })}
                    className="mt-1 w-full h-9 px-3 rounded-xl border border-black/15 text-xs"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Foto Unit</label>
                  <select
                    value={fleetForm.img}
                    onChange={(e) => setFleetForm({ ...fleetForm, img: e.target.value })}
                    className="mt-1 w-full h-9 px-2.5 rounded-xl border border-black/15 text-xs bg-white"
                  >
                    {ASSET_OPTIONS.map((a) => (
                      <option key={a.path} value={a.path}>{a.label}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Kabin & Fitur</label>
                  <input
                    value={fleetForm.cabinId}
                    onChange={(e) => setFleetForm({ ...fleetForm, cabinId: e.target.value })}
                    className="mt-1 w-full h-9 px-3 rounded-xl border border-black/15 text-xs"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Deskripsi Singkat</label>
                  <textarea
                    rows={2}
                    value={fleetForm.descId}
                    onChange={(e) => setFleetForm({ ...fleetForm, descId: e.target.value })}
                    className="mt-1 w-full p-2.5 rounded-xl border border-black/15 text-xs"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleSaveFleetForm}
                  className="flex-1 h-10 rounded-full bg-[#1d1a1c] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{editingFleetIdx !== null ? 'Update Draft' : 'Tambah ke Daftar'}</span>
                </button>
                {editingFleetIdx !== null && (
                  <button
                    type="button"
                    onClick={resetFleetForm}
                    className="px-4 h-10 rounded-full border border-black/15 text-xs font-semibold cursor-pointer"
                  >
                    Batal
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SIMPLE SPLIT-VIEW BLOG MANAGER */}
        {tab === 'blog' && (
          <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 items-start">
            {/* Left: List of Custom & Auto-Generated Blogs */}
            <div className="rounded-2xl border border-black/10 bg-white overflow-hidden">
              <div className="p-4 border-b border-black/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif-display text-lg">Artikel Custom & Bot</h2>
                  <button
                    type="button"
                    onClick={resetBlogForm}
                    className="text-xs font-bold text-[#8C431C] hover:underline cursor-pointer"
                  >
                    + Tulis Baru
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5 bg-[#FAF9F6] p-1 rounded-full border border-black/8">
                  {(['id', 'en'] as const).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => {
                        setBlogLang(l);
                        resetBlogForm();
                      }}
                      className={`py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                        blogLang === l ? 'bg-[#1d1a1c] text-white' : 'text-[#5c5156]'
                      }`}
                    >
                      {l === 'id' ? `ID (${customBlogs.id.length})` : `EN (${customBlogs.en.length})`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-black/8 max-h-[540px] overflow-y-auto">
                {customBlogs[blogLang].length === 0 ? (
                  <div className="p-6 text-center text-xs text-[#8a7f83]">
                    Belum ada artikel custom di bahasa {blogLang.toUpperCase()}. Tulis artikel baru di form sebelah kanan.
                  </div>
                ) : (
                  customBlogs[blogLang].map((b) => (
                    <div key={b.slug} className="p-3.5 flex items-start justify-between gap-2.5 hover:bg-[#FAF9F6]">
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-[#8C431C] font-bold">{b.date} · {b.category}</div>
                        <div className="text-xs font-semibold leading-snug line-clamp-2 mt-0.5">{b.title}</div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => loadBlogForEdit(b)}
                          className="px-2.5 py-1 rounded-full border border-black/15 text-[11px] font-semibold hover:bg-black/5 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBlog(b.slug)}
                          aria-label="Hapus artikel"
                          className="p-1.5 rounded-full text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right: Clean, Streamlined Blog Editor */}
            <div className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-black/10">
                <div>
                  <h3 className="font-serif-display text-2xl">
                    {editingBlogSlug ? 'Edit Artikel' : 'Tulis Artikel Baru'}
                  </h3>
                  <p className="text-xs text-[#5c5156]">
                    Cukup isi judul, cover, dan paragraf. Meta SEO & TL;DR terisi otomatis bila dikosongkan.
                  </p>
                </div>
                <img src={blogImg} alt="" className="w-16 h-11 rounded-lg object-cover bg-black/5 hidden sm:block" />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">Judul Artikel</label>
                <input
                  value={blogTitle}
                  onChange={(e) => {
                    setBlogTitle(e.target.value);
                    if (!editingBlogSlug) setBlogSlug(slugify(e.target.value));
                  }}
                  placeholder="Contoh: Panduan Sewa Hiace Medan ke Danau Toba 2027"
                  className="mt-1 w-full h-11 px-3.5 rounded-xl border border-black/15 text-sm font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Kategori</label>
                  <input
                    value={blogCategory}
                    onChange={(e) => setBlogCategory(e.target.value)}
                    className="mt-1 w-full h-10 px-3 rounded-xl border border-black/15 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Cover Foto</label>
                  <select value={blogImg} onChange={(e) => setBlogImg(e.target.value)} className="mt-1 w-full h-10 px-2.5 rounded-xl border border-black/15 text-xs bg-white">
                    {ASSET_OPTIONS.map((a) => <option key={a.path} value={a.path}>{a.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Unit Rekomendasi</label>
                  <select value={blogRecUnitId} onChange={(e) => setBlogRecUnitId(Number(e.target.value))} className="mt-1 w-full h-10 px-2.5 rounded-xl border border-black/15 text-xs bg-white">
                    {fleetList.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                  </select>
                </div>
              </div>

              {/* Clean Content Sections */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Isi Artikel</label>
                  <button
                    type="button"
                    onClick={() => setBlogSections([...blogSections, { heading: '', body: '', linkToSlug: '', linkLabel: '' }])}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-black/15 text-xs font-semibold cursor-pointer hover:bg-black/5"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Bagian
                  </button>
                </div>
                {blogSections.map((sec, i) => (
                  <div key={i} className="rounded-xl border border-black/10 p-3.5 space-y-2.5 bg-[#FAF9F6]">
                    <input
                      value={sec.heading}
                      onChange={(e) => {
                        const next = [...blogSections];
                        next[i].heading = e.target.value;
                        setBlogSections(next);
                      }}
                      placeholder={`Subjudul #${i + 1} (opsional)`}
                      className="w-full h-9 px-3 rounded-lg border border-black/15 bg-white text-xs font-semibold"
                    />
                    <textarea
                      rows={4}
                      value={sec.body}
                      onChange={(e) => {
                        const next = [...blogSections];
                        next[i].body = e.target.value;
                        setBlogSections(next);
                      }}
                      placeholder="Tulis isi artikel di sini..."
                      className="w-full p-3 rounded-lg border border-black/15 bg-white text-xs leading-relaxed"
                    />
                  </div>
                ))}
              </div>

              {/* Collapsible Advanced SEO & FAQ */}
              <div className="border-t border-black/10 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAdvancedSeo((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5c5156] hover:text-black cursor-pointer"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform ${showAdvancedSeo ? 'rotate-180' : ''}`} />
                  <span>Pengaturan SEO, Internal Backlink & FAQ (Opsional — Otomatis Terisi)</span>
                </button>

                {showAdvancedSeo && (
                  <div className="mt-4 space-y-3 rounded-xl bg-[#FAF9F6] p-4 border border-black/8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10.5px] font-bold uppercase text-[#5c5156]">Slug URL</label>
                        <input value={blogSlug} onChange={(e) => setBlogSlug(slugify(e.target.value))} className="mt-1 w-full h-9 px-3 rounded-lg border border-black/15 bg-white text-xs font-mono" />
                      </div>
                      <div>
                        <label className="text-[10.5px] font-bold uppercase text-[#5c5156]">Keyword Utama</label>
                        <input value={blogKeyword} onChange={(e) => setBlogKeyword(e.target.value)} className="mt-1 w-full h-9 px-3 rounded-lg border border-black/15 bg-white text-xs" />
                      </div>
                      <div>
                        <label className="text-[10.5px] font-bold uppercase text-[#5c5156]">Meta Title ({blogMetaTitle.length}/60)</label>
                        <input value={blogMetaTitle} onChange={(e) => setBlogMetaTitle(e.target.value)} className="mt-1 w-full h-9 px-3 rounded-lg border border-black/15 bg-white text-xs" />
                      </div>
                      <div>
                        <label className="text-[10.5px] font-bold uppercase text-[#5c5156]">Meta Desc ({blogMetaDesc.length}/155)</label>
                        <input value={blogMetaDesc} onChange={(e) => setBlogMetaDesc(e.target.value)} className="mt-1 w-full h-9 px-3 rounded-lg border border-black/15 bg-white text-xs" />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10.5px] font-bold uppercase text-[#5c5156]">TL;DR / Jawaban Cepat AEO</label>
                      <textarea rows={2} value={blogTldr} onChange={(e) => setBlogTldr(e.target.value)} className="mt-1 w-full p-2.5 rounded-lg border border-black/15 bg-white text-xs" />
                    </div>
                    <div>
                      <label className="text-[10.5px] font-bold uppercase text-[#5c5156]">Internal Backlink (Section #1)</label>
                      <select
                        value={blogSections[0]?.linkToSlug || ''}
                        onChange={(e) => {
                          const next = [...blogSections];
                          next[0].linkToSlug = e.target.value;
                          setBlogSections(next);
                        }}
                        className="mt-1 w-full h-9 px-2.5 rounded-lg border border-black/15 bg-white text-xs"
                      >
                        <option value="">-- Pilih artikel terkait (opsional) --</option>
                        {allExistingPosts.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
                      </select>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-black/10 flex justify-end gap-2">
                {editingBlogSlug && (
                  <button
                    type="button"
                    onClick={resetBlogForm}
                    className="px-4 h-11 rounded-full border border-black/15 text-xs font-semibold cursor-pointer"
                  >
                    Batal Edit
                  </button>
                )}
                <button
                  type="button"
                  disabled={busy}
                  onClick={handlePublishBlog}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1d1a1c] hover:bg-[#f39419] text-white px-6 h-11 text-xs font-bold transition cursor-pointer disabled:opacity-50"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>{busy ? 'Publishing...' : editingBlogSlug ? 'Update & Publish Artikel' : 'Publish Artikel ke Hosting'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
