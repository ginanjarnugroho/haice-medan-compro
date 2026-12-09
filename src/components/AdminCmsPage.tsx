import { useState } from 'react';
import { ArrowLeft, Check, KeyRound, Plus, Save, Trash2, UploadCloud, Car, FileText, AlertCircle } from 'lucide-react';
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
  const [tab, setTab] = useState<'fleet' | 'blog'>('fleet');
  const [token, setToken] = useState<string>(() =>
    typeof window !== 'undefined' ? localStorage.getItem('haice_gh_token') || '' : '',
  );
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Fleet State
  const [fleetList, setFleetList] = useState<FleetCatalogRecord[]>(() => getFleetCatalog());
  const [editingFleetIdx, setEditingFleetIdx] = useState<number | null>(null);
  const [fleetForm, setFleetForm] = useState<FleetCatalogRecord>({
    id: 8,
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

  const saveToken = (val: string) => {
    setToken(val);
    if (typeof window !== 'undefined') localStorage.setItem('haice_gh_token', val);
  };

  const handleSaveFleetForm = () => {
    if (!fleetForm.name.trim()) {
      setStatusMsg({ type: 'err', text: 'Nama armada wajib diisi.' });
      return;
    }
    const cleanSlug = fleetForm.slug.trim() || slugify(fleetForm.name);
    const formattedPrice = 'Rp ' + Number(fleetForm.priceNum || 0).toLocaleString('id-ID');
    const nextItem: FleetCatalogRecord = { ...fleetForm, slug: cleanSlug, price: formattedPrice };

    if (editingFleetIdx !== null) {
      const next = [...fleetList];
      next[editingFleetIdx] = nextItem;
      setFleetList(next);
      setEditingFleetIdx(null);
      setStatusMsg({ type: 'ok', text: `Unit "${nextItem.name}" diperbarui di draft. Klik "Publish Fleet to Hosting" untuk live.` });
    } else {
      const nextId = fleetList.length ? Math.max(...fleetList.map((f) => f.id)) + 1 : 0;
      setFleetList([...fleetList, { ...nextItem, id: nextId }]);
      setStatusMsg({ type: 'ok', text: `Unit baru "${nextItem.name}" ditambahkan ke draft. Klik "Publish Fleet to Hosting" untuk live.` });
    }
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

  const publishFleetToGithub = async () => {
    if (!token.trim()) {
      setStatusMsg({ type: 'err', text: 'Masukkan GitHub Personal Access Token terlebih dahulu.' });
      return;
    }
    setBusy(true);
    setStatusMsg(null);
    try {
      const remote = await githubGetFile(token.trim(), 'src/data/fleet-catalog.json');
      await githubPutFile(
        token.trim(),
        'src/data/fleet-catalog.json',
        JSON.stringify(fleetList, null, 2) + '\n',
        'cms(fleet): update vehicle catalog & pricing from /admin',
        remote.sha,
      );
      setStatusMsg({
        type: 'ok',
        text: 'Berhasil! Katalog armada sudah di-push ke GitHub dan sedang otomatis di-deploy ke cPanel (~1 menit).',
      });
    } catch (err) {
      setStatusMsg({ type: 'err', text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const publishNewBlogToGithub = async () => {
    if (!token.trim()) {
      setStatusMsg({ type: 'err', text: 'Masukkan GitHub Personal Access Token terlebih dahulu.' });
      return;
    }
    if (!blogTitle.trim() || !blogSections[0]?.heading.trim()) {
      setStatusMsg({ type: 'err', text: 'Judul artikel dan minimal 1 section wajib diisi.' });
      return;
    }
    setBusy(true);
    setStatusMsg(null);
    try {
      const today = new Date().toISOString().slice(0, 10);
      const cleanSlug = blogSlug.trim() || slugify(blogTitle);
      const recUnit = fleetList.find((f) => f.id === blogRecUnitId) || fleetList[0];

      const newPost: BlogPost = {
        slug: cleanSlug,
        title: blogTitle.trim(),
        metaTitle: (blogMetaTitle.trim() || blogTitle.trim()).slice(0, 58),
        metaDesc: (blogMetaDesc.trim() || blogExcerpt.trim() || blogTitle.trim()).slice(0, 155),
        keyword: blogKeyword.trim() || cleanSlug.replace(/-/g, ' '),
        category: blogCategory,
        readTime: blogLang === 'en' ? '5 min read' : '5 mnt baca',
        date: today,
        authorName: 'Rizal Nasution',
        authorRole: blogLang === 'en' ? 'Senior Route Coordinator, Haice Medan' : 'Koordinator Rute Senior, Haice Medan',
        img: blogImg,
        excerpt: blogExcerpt.trim() || blogTldr.trim(),
        tldr: blogTldr.trim() || blogExcerpt.trim(),
        keyTakeaways: blogSections.filter((s) => s.heading.trim()).slice(0, 3).map((s) => s.heading.trim()),
        sections: blogSections
          .filter((s) => s.heading.trim() && s.body.trim())
          .map((s) => ({
            heading: s.heading.trim(),
            body: s.body.trim(),
            ...(s.linkToSlug ? { linkToSlug: s.linkToSlug, linkLabel: s.linkLabel || undefined } : {}),
          })),
        faqs: blogFaqs.filter((f) => f.q.trim() && f.a.trim()),
        relatedSlugs: allExistingPosts.slice(0, 2).map((p) => p.slug),
        recommendedUnitId: recUnit.id,
        recommendedUnitName: recUnit.name,
      };

      const remoteBlogs = await githubGetFile(token.trim(), 'src/data/generated-blogs.json');
      const parsedBlogs = JSON.parse(remoteBlogs.content) as { en: BlogPost[]; id: BlogPost[] };
      parsedBlogs[blogLang].unshift(newPost);

      await githubPutFile(
        token.trim(),
        'src/data/generated-blogs.json',
        JSON.stringify(parsedBlogs, null, 2) + '\n',
        `cms(blog): publish "${newPost.title}" (${blogLang})`,
        remoteBlogs.sha,
      );

      // Update sitemap.xml
      const remoteSitemap = await githubGetFile(token.trim(), 'public/sitemap.xml');
      const pageUrl = blogLang === 'en' ? `https://hiacemedan.com/blog/${cleanSlug}` : `https://hiacemedan.com/id/blog/${cleanSlug}`;
      const sitemapBlock = `\n  <url>\n    <loc>${pageUrl}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>\n</urlset>`;
      if (!remoteSitemap.content.includes(pageUrl)) {
        await githubPutFile(
          token.trim(),
          'public/sitemap.xml',
          remoteSitemap.content.replace('</urlset>', sitemapBlock),
          `cms(sitemap): add ${cleanSlug}`,
          remoteSitemap.sha,
        );
      }

      setCustomBlogs(parsedBlogs);
      setBlogTitle('');
      setBlogSlug('');
      setBlogMetaTitle('');
      setBlogMetaDesc('');
      setBlogExcerpt('');
      setBlogTldr('');
      setBlogSections([{ heading: '', body: '', linkToSlug: '', linkLabel: '' }]);
      setBlogFaqs([{ q: '', a: '' }]);
      setStatusMsg({
        type: 'ok',
        text: `Artikel "${newPost.title}" berhasil dipublish ke GitHub & sitemap.xml! Sedang otomatis deploy ke cPanel (~1 menit).`,
      });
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
              <div className="text-sm font-bold tracking-tight">Haice Medan Studio CMS</div>
              <div className="text-[11px] text-[#5c5156]">Manage Fleet Catalog & Manual Blogs</div>
            </div>
          </div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold hover:bg-black/5 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Website</span>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
        {/* GitHub Auth Bar */}
        <section className="rounded-2xl border border-[#e6c7b4] bg-white p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-[#FFF5EE] p-2.5 text-[#8C431C]">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold">Koneksi Publish ke Hosting (GitHub Token)</h2>
                <p className="text-xs text-[#5c5156] mt-0.5">
                  Token disimpan hanya di browser Anda (localStorage). Setiap klik Publish akan otomatis commit ke GitHub & deploy ke cPanel.
                </p>
              </div>
            </div>
            <input
              type="password"
              value={token}
              onChange={(e) => saveToken(e.target.value)}
              placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
              className="w-full sm:w-80 h-10 px-3.5 rounded-xl border border-black/15 text-xs font-mono bg-[#FAF9F6]"
            />
          </div>
        </section>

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

        {/* Mode Switch Tabs */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('fleet')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border transition cursor-pointer ${
              tab === 'fleet' ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white text-[#5c5156] border-black/15'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>Katalog Armada ({fleetList.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('blog')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border transition cursor-pointer ${
              tab === 'blog' ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white text-[#5c5156] border-black/15'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Tulis Blog Manual ({customBlogs.en.length + customBlogs.id.length} custom)</span>
          </button>
        </div>

        {/* TAB 1: FLEET CATALOG */}
        {tab === 'fleet' && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-6 items-start">
            {/* Existing Fleet List */}
            <div className="rounded-2xl border border-black/10 bg-white overflow-hidden">
              <div className="px-5 py-4 border-b border-black/10 flex items-center justify-between">
                <h3 className="font-serif-display text-xl">Daftar Armada Aktif</h3>
                <button
                  type="button"
                  disabled={busy}
                  onClick={publishFleetToGithub}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1d1a1c] hover:bg-[#f39419] text-white px-4 py-2 text-xs font-semibold transition cursor-pointer disabled:opacity-50"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>{busy ? 'Publishing...' : 'Publish Fleet to Hosting'}</span>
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
                          setFleetList(fleetList.filter((_, i) => i !== idx));
                          setStatusMsg({ type: 'ok', text: `"${u.name}" dihapus dari draft. Klik Publish untuk menyimpan.` });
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

            {/* Add / Edit Fleet Form */}
            <div className="rounded-2xl border border-black/10 bg-white p-5 space-y-3.5">
              <h3 className="font-serif-display text-xl">
                {editingFleetIdx !== null ? `Edit: ${fleetForm.name}` : 'Tambah Armada Baru'}
              </h3>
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
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Tarif / Hari (Angka)</label>
                  <input
                    type="number"
                    value={fleetForm.priceNum}
                    onChange={(e) => setFleetForm({ ...fleetForm, priceNum: Number(e.target.value) })}
                    className="mt-1 w-full h-9 px-3 rounded-xl border border-black/15 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Label Kursi (ID)</label>
                  <input
                    value={fleetForm.seatsId}
                    onChange={(e) => setFleetForm({ ...fleetForm, seatsId: e.target.value })}
                    className="mt-1 w-full h-9 px-3 rounded-xl border border-black/15 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Seats Label (EN)</label>
                  <input
                    value={fleetForm.seatsEn}
                    onChange={(e) => setFleetForm({ ...fleetForm, seatsEn: e.target.value })}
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
                <div>
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Pilih Foto</label>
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
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Kabin (ID)</label>
                  <input
                    value={fleetForm.cabinId}
                    onChange={(e) => setFleetForm({ ...fleetForm, cabinId: e.target.value })}
                    className="mt-1 w-full h-9 px-3 rounded-xl border border-black/15 text-xs"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-bold uppercase text-[#5c5156]">Deskripsi Singkat (ID)</label>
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
                  <span>{editingFleetIdx !== null ? 'Simpan Perubahan' : 'Tambah ke Daftar'}</span>
                </button>
                {editingFleetIdx !== null && (
                  <button
                    type="button"
                    onClick={() => setEditingFleetIdx(null)}
                    className="px-4 h-10 rounded-full border border-black/15 text-xs font-semibold cursor-pointer"
                  >
                    Batal
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MANUAL BLOG WRITER */}
        {tab === 'blog' && (
          <div className="rounded-2xl border border-black/10 bg-white p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/10">
              <div>
                <h3 className="font-serif-display text-2xl">Tulis Artikel Blog Manual</h3>
                <p className="text-xs text-[#5c5156]">Artikel langsung masuk ke website, sitemap.xml, dan otomatis ter-deploy ke cPanel.</p>
              </div>
              <div className="flex gap-2">
                {(['id', 'en'] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setBlogLang(l)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                      blogLang === l ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white border-black/15'
                    }`}
                  >
                    {l === 'id' ? 'Bahasa Indonesia (/id/blog/)' : 'English (/blog/)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">Judul Artikel (H1)</label>
                <input
                  value={blogTitle}
                  onChange={(e) => {
                    setBlogTitle(e.target.value);
                    if (!blogSlug) setBlogSlug(slugify(e.target.value));
                  }}
                  placeholder="Contoh: Panduan Sewa Hiace Medan untuk Wisata Keluarga 2027"
                  className="mt-1 w-full h-10 px-3 rounded-xl border border-black/15 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">Slug URL</label>
                <input
                  value={blogSlug}
                  onChange={(e) => setBlogSlug(slugify(e.target.value))}
                  placeholder="panduan-sewa-hiace-medan-2027"
                  className="mt-1 w-full h-10 px-3 rounded-xl border border-black/15 text-sm font-mono"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">
                  SEO Meta Title ({blogMetaTitle.length}/60 chars)
                </label>
                <input
                  value={blogMetaTitle}
                  onChange={(e) => setBlogMetaTitle(e.target.value)}
                  placeholder="Maksimal 60 karakter untuk SEOquake"
                  className="mt-1 w-full h-10 px-3 rounded-xl border border-black/15 text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">
                  SEO Meta Description ({blogMetaDesc.length}/155 chars)
                </label>
                <input
                  value={blogMetaDesc}
                  onChange={(e) => setBlogMetaDesc(e.target.value)}
                  placeholder="120–155 karakter ringkasan Google"
                  className="mt-1 w-full h-10 px-3 rounded-xl border border-black/15 text-xs"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">Kategori & Keyword</label>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <input
                    value={blogCategory}
                    onChange={(e) => setBlogCategory(e.target.value)}
                    placeholder="Panduan Wisata"
                    className="h-10 px-3 rounded-xl border border-black/15 text-xs"
                  />
                  <input
                    value={blogKeyword}
                    onChange={(e) => setBlogKeyword(e.target.value)}
                    placeholder="sewa hiace medan"
                    className="h-10 px-3 rounded-xl border border-black/15 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">Cover & Unit Rekomendasi</label>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <select value={blogImg} onChange={(e) => setBlogImg(e.target.value)} className="h-10 px-2.5 rounded-xl border border-black/15 text-xs bg-white">
                    {ASSET_OPTIONS.map((a) => <option key={a.path} value={a.path}>{a.label}</option>)}
                  </select>
                  <select value={blogRecUnitId} onChange={(e) => setBlogRecUnitId(Number(e.target.value))} className="h-10 px-2.5 rounded-xl border border-black/15 text-xs bg-white">
                    {fleetList.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">Excerpt (Ringkasan Kartu)</label>
                <textarea rows={2} value={blogExcerpt} onChange={(e) => setBlogExcerpt(e.target.value)} className="mt-1 w-full p-3 rounded-xl border border-black/15 text-xs" />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">TL;DR / Jawaban Cepat (AEO Google & AI)</label>
                <textarea rows={2} value={blogTldr} onChange={(e) => setBlogTldr(e.target.value)} className="mt-1 w-full p-3 rounded-xl border border-black/15 text-xs" />
              </div>
            </div>

            {/* Sections */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold">Isi Artikel (Sections + Internal Backlink)</h4>
                <button
                  type="button"
                  onClick={() => setBlogSections([...blogSections, { heading: '', body: '', linkToSlug: '', linkLabel: '' }])}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-black/15 text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Tambah Section
                </button>
              </div>
              {blogSections.map((sec, i) => (
                <div key={i} className="rounded-xl border border-black/10 p-4 space-y-2.5 bg-[#FAF9F6]">
                  <input
                    value={sec.heading}
                    onChange={(e) => {
                      const next = [...blogSections];
                      next[i].heading = e.target.value;
                      setBlogSections(next);
                    }}
                    placeholder={`Subjudul H2 #${i + 1}`}
                    className="w-full h-9 px-3 rounded-lg border border-black/15 bg-white text-xs font-semibold"
                  />
                  <textarea
                    rows={3}
                    value={sec.body}
                    onChange={(e) => {
                      const next = [...blogSections];
                      next[i].body = e.target.value;
                      setBlogSections(next);
                    }}
                    placeholder="Tulis paragraf lengkap di sini..."
                    className="w-full p-3 rounded-lg border border-black/15 bg-white text-xs"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <select
                      value={sec.linkToSlug}
                      onChange={(e) => {
                        const next = [...blogSections];
                        next[i].linkToSlug = e.target.value;
                        setBlogSections(next);
                      }}
                      className="h-9 px-2.5 rounded-lg border border-black/15 bg-white text-xs"
                    >
                      <option value="">-- Internal Backlink (Opsional) --</option>
                      {allExistingPosts.map((p) => (
                        <option key={p.slug} value={p.slug}>{p.title}</option>
                      ))}
                    </select>
                    <input
                      value={sec.linkLabel}
                      onChange={(e) => {
                        const next = [...blogSections];
                        next[i].linkLabel = e.target.value;
                        setBlogSections(next);
                      }}
                      placeholder="Teks ajakan baca terkait (opsional)"
                      className="h-9 px-3 rounded-lg border border-black/15 bg-white text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* FAQs */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold">FAQ Artikel (Schema FAQPage)</h4>
                <button
                  type="button"
                  onClick={() => setBlogFaqs([...blogFaqs, { q: '', a: '' }])}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-black/15 text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Tambah FAQ
                </button>
              </div>
              {blogFaqs.map((f, i) => (
                <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    value={f.q}
                    onChange={(e) => {
                      const next = [...blogFaqs];
                      next[i].q = e.target.value;
                      setBlogFaqs(next);
                    }}
                    placeholder="Pertanyaan..."
                    className="h-9 px-3 rounded-lg border border-black/15 text-xs"
                  />
                  <input
                    value={f.a}
                    onChange={(e) => {
                      const next = [...blogFaqs];
                      next[i].a = e.target.value;
                      setBlogFaqs(next);
                    }}
                    placeholder="Jawaban singkat..."
                    className="h-9 px-3 rounded-lg border border-black/15 text-xs"
                  />
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-black/10 flex justify-end">
              <button
                type="button"
                disabled={busy}
                onClick={publishNewBlogToGithub}
                className="inline-flex items-center gap-2 rounded-full bg-[#1d1a1c] hover:bg-[#f39419] text-white px-6 py-3 text-xs font-bold transition cursor-pointer disabled:opacity-50"
              >
                <UploadCloud className="w-4 h-4" />
                <span>{busy ? 'Publishing...' : 'Publish Blog to Hosting'}</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
