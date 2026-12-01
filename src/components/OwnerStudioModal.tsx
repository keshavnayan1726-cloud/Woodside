import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  FolderKanban,
  ImagePlus,
  Inbox,
  Instagram,
  KeyRound,
  Lock,
  LogOut,
  PackagePlus,
  PenSquare,
  Plus,
  Trash2,
  Upload,
  UserCheck,
  X,
} from 'lucide-react';
import type { BrandProfile, InquiryRecord, InstagramPost, OwnerUpdate, Product, Project, UploadedAsset } from '../types';
import { api, setOwnerToken } from '../lib/api';
import { SEVEN_CATEGORIES } from './Collections';

interface OwnerStudioModalProps {
  open: boolean;
  isAuthed: boolean;
  brand: BrandProfile;
  products: Product[];
  projects: Project[];
  instagramPosts: InstagramPost[];
  ownerUpdates: OwnerUpdate[];
  assets: UploadedAsset[];
  onClose: () => void;
  onAuthChange: (authed: boolean) => void;
  onRefreshData: () => Promise<void>;
}

type StudioTab = 'upload' | 'products' | 'instagram' | 'owner' | 'projects' | 'inquiries';

export function OwnerStudioModal({
  open,
  isAuthed,
  brand,
  products,
  projects,
  instagramPosts,
  ownerUpdates,
  assets,
  onClose,
  onAuthChange,
  onRefreshData,
}: OwnerStudioModalProps) {
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<StudioTab>('upload');
  const [toast, setToast] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Inquiries state
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);

  // Upload state
  const [uploadSection, setUploadSection] = useState('showroom');
  const [uploadCaption, setUploadCaption] = useState('');

  // Product form
  const [prodTitle, setProdTitle] = useState('');
  const [prodCat, setProdCat] = useState('Modular Kitchens');
  const [prodPrice, setProdPrice] = useState('');
  const [prodDims, setProdDims] = useState('Made to Measure');
  const [prodMat, setProdMat] = useState('CenturyPly BWP + Action Tesa HDHMR');
  const [prodHw, setProdHw] = useState('Hettich Germany Soft-Close');
  const [prodDesc, setProdDesc] = useState('');
  const [prodImg, setProdImg] = useState('./media/luxury-modular-kitchen.jpg');

  // Instagram form
  const [igTitle, setIgTitle] = useState('');
  const [igUrl, setIgUrl] = useState('https://www.instagram.com/woodsideluxurykitchenwardrobe/');
  const [igMediaUrl, setIgMediaUrl] = useState('./media/reel-craftsmanship-1.mp4');
  const [igType, setIgType] = useState<'reel' | 'photo'>('reel');
  const [igTag, setIgTag] = useState('Modular Kitchens');
  const [igCaption, setIgCaption] = useState('');

  // Owner story + profile form
  const [profileForm, setProfileForm] = useState<BrandProfile>(brand);
  const [dispatchHeadline, setDispatchHeadline] = useState('');
  const [dispatchAuthor, setDispatchAuthor] = useState('Priyansh & Deepali');
  const [dispatchTag, setDispatchTag] = useState('Studio News');
  const [dispatchImg, setDispatchImg] = useState('./media/interior-heritage-arch.jpg');
  const [dispatchStory, setDispatchStory] = useState('');
  const [newPass, setNewPass] = useState('');

  // Project form
  const [projTitle, setProjTitle] = useState('');
  const [projSeg, setProjSeg] = useState('Residential');
  const [projLoc, setProjLoc] = useState('Gurugram NCR');
  const [projArea, setProjArea] = useState('4,200 sq. ft.');
  const [projScope, setProjScope] = useState('Modular Kitchen, Wardrobes & Furniture');
  const [projImg, setProjImg] = useState('./media/project-staircase-villa.png');
  const [projDesc, setProjDesc] = useState('');

  useEffect(() => {
    setProfileForm(brand);
  }, [brand]);

  useEffect(() => {
    if (open && isAuthed) {
      api
        .getInquiries()
        .then((r) => setInquiries(r.inquiries))
        .catch(() => {});
    }
  }, [open, isAuthed]);

  if (!open) return null;

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setBusy(true);
    try {
      const res = await api.ownerLogin(passcode);
      setOwnerToken(res.token);
      onAuthChange(true);
      setPasscode('');
      notify('Authenticated into Woodside Habitat Owner Studio.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = () => {
    setOwnerToken(null);
    onAuthChange(false);
  };

  const handleFileUpload = async (file: File, section: string, caption = '', onDone?: (url: string) => void) => {
    setBusy(true);
    try {
      const res = await api.uploadMedia(file, section, caption);
      await onRefreshData();
      if (onDone) onDone(res.asset.url);
      notify(`Uploaded ${file.name} cleanly to /uploads.`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0d0104]/92 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card-luxe max-w-6xl w-full min-h-[75vh] max-h-[92vh] flex flex-col overflow-hidden"
      >
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#100206] border-b hairline flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 border hairline bg-[#5C101C]/60 flex items-center justify-center text-[#E8CF8F]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A24B]">Woodside Habitat CMS</p>
              <h2 className="font-display text-xl text-[#F3EAD8]">Owner Studio &amp; Media Upload Center</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAuthed && (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 border hairline text-[10px] tracking-[0.2em] uppercase text-[#B3A493] hover:text-[#E8CF8F] inline-flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" /> Lock Studio
              </button>
            )}
            <button type="button" onClick={onClose} className="p-2 border hairline text-[#E8CF8F]">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {toast && (
          <div className="px-6 py-2.5 bg-[#5C101C]/80 border-b hairline text-xs text-[#E8CF8F] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C9A24B]" /> {toast}
          </div>
        )}

        {/* Authentication View */}
        {!isAuthed ? (
          <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
            <form onSubmit={handleLogin} className="max-w-md w-full card-luxe p-7 sm:p-9 space-y-5">
              <div className="text-center">
                <KeyRound className="w-8 h-8 text-[#C9A24B] mx-auto mb-3" />
                <h3 className="font-display text-2xl text-[#F3EAD8]">Owner Verification</h3>
                <p className="text-xs text-[#B3A493] mt-1.5 leading-relaxed">
                  Sign in as Priyansh Dhawan or Deepali Madhwani to upload showroom photos &amp; videos, publish Instagram Reels, edit products, and review client inquiries.
                </p>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.24em] uppercase text-[#C9A24B] mb-1.5">
                  Studio Passcode
                </label>
                <input
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter studio passcode"
                  className="w-full bg-[#140409] border hairline px-4 py-3 text-sm text-[#F3EAD8] focus:outline-none focus:border-[#E8CF8F]"
                />
                <p className="text-[11px] text-[#B3A493]/80 mt-2">
                  Initial client handoff passcode: <code className="text-[#E8CF8F]">woodside2010</code> (editable after sign-in).
                </p>
              </div>

              {authError && <p className="text-xs text-red-300">{authError}</p>}

              <button type="submit" disabled={busy} className="btn btn-gold w-full">
                {busy ? 'Verifying...' : 'Unlock Owner Studio'}
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Sidebar Navigation */}
            <nav className="md:w-60 bg-[#100206]/85 border-b md:border-b-0 md:border-r hairline p-3 flex md:flex-col gap-1.5 overflow-x-auto shrink-0">
              {[
                { id: 'upload', label: 'Upload Photos & Media', icon: ImagePlus },
                { id: 'products', label: 'Products & Catalog', icon: PackagePlus },
                { id: 'instagram', label: 'Instagram & Reels', icon: Instagram },
                { id: 'owner', label: 'Owner Story & Info', icon: UserCheck },
                { id: 'projects', label: 'Portfolio Sites', icon: FolderKanban },
                { id: 'inquiries', label: `Client Leads (${inquiries.length})`, icon: Inbox },
              ].map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id as StudioTab)}
                    className={`px-3.5 py-2.5 text-left text-xs flex items-center gap-2.5 border whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#5C101C]/70 border-[#E8CF8F] text-[#F3EAD8]'
                        : 'border-transparent text-[#B3A493] hover:text-[#F3EAD8] hover:bg-[#1C060C]'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#C9A24B] shrink-0" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Active Tab Body */}
            <div className="flex-1 p-5 sm:p-8 overflow-y-auto space-y-8">
              {/* TAB 1: UPLOAD PHOTOS & MEDIA */}
              {tab === 'upload' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl text-[#F3EAD8]">Upload Showroom Photos &amp; Video Reels</h3>
                    <p className="text-xs text-[#B3A493] mt-1">
                      Upload JPG, PNG, WEBP photos or MP4/MOV reels directly from your phone or computer. Files save persistently to the server.
                    </p>
                  </div>

                  <div className="p-6 border border-dashed border-[#C9A24B]/55 bg-[#140409]/70 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C9A24B] mb-1">
                          Destination Tag
                        </label>
                        <select
                          value={uploadSection}
                          onChange={(e) => setUploadSection(e.target.value)}
                          className="w-full bg-[#1C060C] border hairline px-3 py-2 text-xs text-[#F3EAD8]"
                        >
                          <option value="showroom">Showroom &amp; Furniture</option>
                          <option value="kitchens">Modular Kitchens</option>
                          <option value="wardrobes">Modular Wardrobes</option>
                          <option value="reels">Instagram Video Reel</option>
                          <option value="founders">Founders / Team Portrait</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C9A24B] mb-1">
                          Optional Caption
                        </label>
                        <input
                          value={uploadCaption}
                          onChange={(e) => setUploadCaption(e.target.value)}
                          placeholder="e.g., Fluted Walnut Kitchen at DLF Camellias"
                          className="w-full bg-[#1C060C] border hairline px-3 py-2 text-xs text-[#F3EAD8]"
                        />
                      </div>
                    </div>

                    <label className="flex flex-col items-center justify-center py-8 cursor-pointer border hairline-soft bg-[#1C060C]/50 hover:bg-[#1C060C] transition-colors">
                      <Upload className="w-8 h-8 text-[#C9A24B] mb-2" />
                      <span className="text-sm text-[#F3EAD8]">
                        {busy ? 'Uploading to server...' : 'Click to Choose Photo or Video File (Max 40MB)'}
                      </span>
                      <input
                        type="file"
                        accept="image/*,video/mp4,video/webm,video/quicktime"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload(file, uploadSection, uploadCaption);
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <h4 className="text-xs tracking-[0.24em] uppercase text-[#E8CF8F] mb-3">
                      Uploaded Server Assets ({assets.length})
                    </h4>
                    {assets.length === 0 ? (
                      <p className="text-xs text-[#B3A493]">No custom uploads yet. Upload your first showroom photo or reel above.</p>
                    ) : (
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {assets.map((a) => (
                          <div key={a.id} className="p-3 bg-[#140409] border hairline-soft space-y-2.5">
                            <div className="aspect-[16/10] bg-black overflow-hidden border hairline-soft">
                              {a.mime_type.startsWith('video/') ? (
                                <video src={a.url} controls className="w-full h-full object-cover" />
                              ) : (
                                <img src={a.url} alt={a.original_name} className="w-full h-full object-cover" />
                              )}
                            </div>
                            <p className="text-xs text-[#F3EAD8] truncate">{a.caption || a.original_name}</p>
                            <div className="flex flex-wrap gap-1.5">
                              {!a.mime_type.startsWith('video/') && (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await api.updateBrandProfile({ foundersPhotoUrl: a.url });
                                    await onRefreshData();
                                    notify('Updated Founders Portrait photo!');
                                  }}
                                  className="px-2 py-1 text-[10px] border hairline text-[#E8CF8F] hover:bg-[#5C101C]"
                                >
                                  Set Founder Photo
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard?.writeText(a.url);
                                  notify(`Copied asset path: ${a.url}`);
                                }}
                                className="px-2 py-1 text-[10px] border hairline text-[#C9A24B]"
                              >
                                Copy Path
                              </button>
                              <button
                                type="button"
                                onClick={async () => {
                                  await api.deleteAsset(a.id);
                                  await onRefreshData();
                                  notify('Removed uploaded asset.');
                                }}
                                className="ml-auto p-1 text-[#B3A493] hover:text-red-300"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: PRODUCTS */}
              {tab === 'products' && (
                <div className="space-y-8">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await api.addProduct({
                          title: prodTitle,
                          category: prodCat,
                          price_label: prodPrice,
                          dimensions: prodDims,
                          core_material: prodMat,
                          hardware_brand: prodHw,
                          description: prodDesc,
                          image_url: prodImg,
                          featured: true,
                        });
                        await onRefreshData();
                        setProdTitle('');
                        setProdDesc('');
                        notify('Added new signature piece to live catalog!');
                      } catch (err) {
                        notify(err instanceof Error ? err.message : 'Error saving product.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="p-6 bg-[#140409] border hairline space-y-4"
                  >
                    <h3 className="font-display text-2xl text-[#F3EAD8]">Add Furniture / Modular Piece</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        required
                        value={prodTitle}
                        onChange={(e) => setProdTitle(e.target.value)}
                        placeholder="Piece title (e.g., Verona Curved Velvet Sofa)"
                        className="bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      />
                      <select
                        value={prodCat}
                        onChange={(e) => setProdCat(e.target.value)}
                        className="bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      >
                        {SEVEN_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <input
                        required
                        value={prodPrice}
                        onChange={(e) => setProdPrice(e.target.value)}
                        placeholder="Price label (e.g., ₹1,65,000)"
                        className="bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      />
                      <input
                        value={prodDims}
                        onChange={(e) => setProdDims(e.target.value)}
                        placeholder="Dimensions"
                        className="bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      />
                      <input
                        value={prodMat}
                        onChange={(e) => setProdMat(e.target.value)}
                        placeholder="Core Material (CenturyPly, Teak, Fenix)"
                        className="bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      />
                      <input
                        value={prodHw}
                        onChange={(e) => setProdHw(e.target.value)}
                        placeholder="Hardware Brand"
                        className="bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        required
                        value={prodImg}
                        onChange={(e) => setProdImg(e.target.value)}
                        placeholder="Image URL or upload file ->"
                        className="flex-1 min-w-[200px] bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      />
                      <label className="px-4 py-2.5 border hairline text-xs text-[#E8CF8F] cursor-pointer hover:bg-[#5C101C]">
                        Upload Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileUpload(f, 'products', prodTitle || f.name, (url) => setProdImg(url));
                          }}
                        />
                      </label>
                    </div>
                    <textarea
                      required
                      rows={2}
                      value={prodDesc}
                      onChange={(e) => setProdDesc(e.target.value)}
                      placeholder="Craftsmanship & finish description..."
                      className="w-full bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                    />
                    <button type="submit" disabled={busy} className="btn btn-gold">
                      <Plus className="w-3.5 h-3.5" /> Publish to Catalog
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    <h4 className="text-xs tracking-[0.24em] uppercase text-[#E8CF8F]">
                      Live Catalog Items ({products.length})
                    </h4>
                    {products.map((p) => (
                      <div key={p.id} className="p-3 bg-[#140409] border hairline-soft flex items-center gap-3">
                        <img src={p.image_url} alt={p.title} className="w-12 h-12 object-cover border hairline" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#F3EAD8] truncate">{p.title}</p>
                          <p className="text-[11px] text-[#B3A493]">
                            {p.category} · {p.price_label}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deleteProduct(p.id);
                            await onRefreshData();
                            notify('Deleted catalog item.');
                          }}
                          className="p-2 text-[#B3A493] hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: INSTAGRAM & REELS */}
              {tab === 'instagram' && (
                <div className="space-y-8">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await api.addInstagramPost({
                          title: igTitle,
                          instagram_url: igUrl,
                          media_url: igMediaUrl,
                          poster_url: igMediaUrl.endsWith('.mp4') ? './media/luxury-modular-kitchen.jpg' : igMediaUrl,
                          media_type: igType,
                          category_tag: igTag,
                          caption: igCaption,
                        });
                        await onRefreshData();
                        setIgTitle('');
                        setIgCaption('');
                        notify('Published Reel/Post to live Instagram Studio!');
                      } catch (err) {
                        notify(err instanceof Error ? err.message : 'Unable to save Instagram post.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="p-6 bg-[#140409] border hairline space-y-4"
                  >
                    <h3 className="font-display text-2xl text-[#F3EAD8]">
                      Add Instagram Reel or Post ({brand.instagramHandle})
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        required
                        value={igTitle}
                        onChange={(e) => setIgTitle(e.target.value)}
                        placeholder="Reel / Post Headline"
                        className="bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      />
                      <select
                        value={igType}
                        onChange={(e) => setIgType(e.target.value as 'reel' | 'photo')}
                        className="bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      >
                        <option value="reel">Reel / Video Walkthrough</option>
                        <option value="photo">Curated Photo Post</option>
                      </select>
                      <input
                        value={igUrl}
                        onChange={(e) => setIgUrl(e.target.value)}
                        placeholder="Instagram Reel/Post Link (auto-generates live embed)"
                        className="bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      />
                      <input
                        value={igTag}
                        onChange={(e) => setIgTag(e.target.value)}
                        placeholder="Category tag (e.g., Wardrobes, Kitchens)"
                        className="bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        value={igMediaUrl}
                        onChange={(e) => setIgMediaUrl(e.target.value)}
                        placeholder="Direct MP4/Photo URL or upload video/photo ->"
                        className="flex-1 min-w-[200px] bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                      />
                      <label className="px-4 py-2.5 border hairline text-xs text-[#E8CF8F] cursor-pointer hover:bg-[#5C101C]">
                        Upload Video / Photo
                        <input
                          type="file"
                          accept="image/*,video/mp4,video/webm,video/quicktime"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileUpload(f, 'reels', igTitle || f.name, (url) => setIgMediaUrl(url));
                          }}
                        />
                      </label>
                    </div>
                    <textarea
                      rows={2}
                      value={igCaption}
                      onChange={(e) => setIgCaption(e.target.value)}
                      placeholder="Instagram caption..."
                      className="w-full bg-[#1C060C] border hairline px-3.5 py-2.5 text-xs text-[#F3EAD8]"
                    />
                    <button type="submit" disabled={busy} className="btn btn-gold">
                      Publish to Instagram Showcase
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {instagramPosts.map((ig) => (
                      <div key={ig.id} className="p-3 bg-[#140409] border hairline-soft flex items-center gap-3">
                        <div className="w-12 h-12 bg-black border hairline overflow-hidden shrink-0">
                          <img src={ig.poster_url || ig.media_url} alt={ig.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#F3EAD8] truncate">{ig.title}</p>
                          <p className="text-[11px] text-[#B3A493] truncate">
                            {ig.media_type.toUpperCase()} · {ig.instagram_url}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deleteInstagramPost(ig.id);
                            await onRefreshData();
                            notify('Removed Instagram post.');
                          }}
                          className="p-2 text-[#B3A493] hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: OWNER STORY, INFO & DISPATCHES */}
              {tab === 'owner' && (
                <div className="space-y-8">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await api.updateBrandProfile(profileForm);
                        await onRefreshData();
                        notify('Updated Woodside Habitat Brand & Owner Profile!');
                      } catch (err) {
                        notify(err instanceof Error ? err.message : 'Failed to save brand profile.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="p-6 bg-[#140409] border hairline space-y-4"
                  >
                    <h3 className="font-display text-2xl text-[#F3EAD8]">Edit Owner &amp; Showroom Information</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] uppercase text-[#C9A24B] mb-1">
                          Founders Title
                        </label>
                        <input
                          value={profileForm.foundersHeading}
                          onChange={(e) => setProfileForm({ ...profileForm, foundersHeading: e.target.value })}
                          className="w-full bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] uppercase text-[#C9A24B] mb-1">
                          Studio Hours
                        </label>
                        <input
                          value={profileForm.hours}
                          onChange={(e) => setProfileForm({ ...profileForm, hours: e.target.value })}
                          className="w-full bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#C9A24B] mb-1">
                        Showroom Address
                      </label>
                      <input
                        value={profileForm.address}
                        onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                        className="w-full bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#C9A24B] mb-1">
                        Founders Story / Manifesto Note
                      </label>
                      <textarea
                        rows={3}
                        value={profileForm.foundersNote}
                        onChange={(e) => setProfileForm({ ...profileForm, foundersNote: e.target.value })}
                        className="w-full bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        value={profileForm.foundersPhotoUrl}
                        onChange={(e) => setProfileForm({ ...profileForm, foundersPhotoUrl: e.target.value })}
                        placeholder="Founders portrait photo URL"
                        className="flex-1 min-w-[200px] bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                      <label className="px-4 py-2 border hairline text-xs text-[#E8CF8F] cursor-pointer hover:bg-[#5C101C]">
                        Upload Owner Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f)
                              handleFileUpload(f, 'founders', 'Founders Portrait', (url) =>
                                setProfileForm((prev) => ({ ...prev, foundersPhotoUrl: url }))
                              );
                          }}
                        />
                      </label>
                    </div>
                    <button type="submit" disabled={busy} className="btn btn-gold">
                      Save Brand &amp; Owner Profile
                    </button>
                  </form>

                  {/* Publish New Owner Dispatch */}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await api.addOwnerUpdate({
                          author_name: dispatchAuthor,
                          headline: dispatchHeadline,
                          tag: dispatchTag,
                          image_url: dispatchImg,
                          story: dispatchStory,
                        });
                        await onRefreshData();
                        setDispatchHeadline('');
                        setDispatchStory('');
                        notify('Published new Owner Dispatch!');
                      } catch (err) {
                        notify(err instanceof Error ? err.message : 'Unable to publish update.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="p-6 bg-[#140409] border hairline space-y-4"
                  >
                    <h4 className="font-display text-xl text-[#F3EAD8] flex items-center gap-2">
                      <PenSquare className="w-4 h-4 text-[#C9A24B]" /> Publish Owner Announcement / Journal Note
                    </h4>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <input
                        required
                        value={dispatchHeadline}
                        onChange={(e) => setDispatchHeadline(e.target.value)}
                        placeholder="Headline"
                        className="sm:col-span-2 bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                      <input
                        value={dispatchTag}
                        onChange={(e) => setDispatchTag(e.target.value)}
                        placeholder="Tag (e.g., New Collection)"
                        className="bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        value={dispatchAuthor}
                        onChange={(e) => setDispatchAuthor(e.target.value)}
                        placeholder="Author"
                        className="w-48 bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                      <input
                        value={dispatchImg}
                        onChange={(e) => setDispatchImg(e.target.value)}
                        placeholder="Image URL"
                        className="flex-1 min-w-[180px] bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                      <label className="px-3.5 py-2 border hairline text-xs text-[#E8CF8F] cursor-pointer hover:bg-[#5C101C]">
                        Upload Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileUpload(f, 'updates', dispatchHeadline || f.name, (url) => setDispatchImg(url));
                          }}
                        />
                      </label>
                    </div>
                    <textarea
                      required
                      rows={3}
                      value={dispatchStory}
                      onChange={(e) => setDispatchStory(e.target.value)}
                      placeholder="Write your founder message or factory announcement..."
                      className="w-full bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                    />
                    <button type="submit" disabled={busy} className="btn btn-outline">
                      Publish Dispatch
                    </button>
                  </form>

                  <div className="space-y-2">
                    {ownerUpdates.map((u) => (
                      <div key={u.id} className="p-3 bg-[#140409] border hairline-soft flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm text-[#F3EAD8] truncate">{u.headline}</p>
                          <p className="text-[11px] text-[#B3A493]">{u.author_name} · {u.tag}</p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deleteOwnerUpdate(u.id);
                            await onRefreshData();
                            notify('Deleted dispatch.');
                          }}
                          className="p-2 text-[#B3A493] hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Change Passcode */}
                  <div className="p-5 bg-[#140409] border hairline-soft flex flex-wrap items-center gap-3">
                    <input
                      type="password"
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                      placeholder="New Studio Passcode (min 6 chars)"
                      className="flex-1 min-w-[200px] bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          const res = await api.changePasscode(newPass);
                          setNewPass('');
                          notify(res.message);
                        } catch (err) {
                          notify(err instanceof Error ? err.message : 'Unable to update passcode.');
                        }
                      }}
                      className="btn btn-dark !py-2.5 !px-4 text-[10px]"
                    >
                      Update Passcode
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 5: PORTFOLIO SITES */}
              {tab === 'projects' && (
                <div className="space-y-8">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await api.addProject({
                          title: projTitle,
                          segment: projSeg,
                          location: projLoc,
                          area_sqft: projArea,
                          scope: projScope,
                          image_url: projImg,
                          description: projDesc,
                          featured: true,
                        });
                        await onRefreshData();
                        setProjTitle('');
                        setProjDesc('');
                        notify('Added portfolio commission!');
                      } catch (err) {
                        notify(err instanceof Error ? err.message : 'Error adding project.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="p-6 bg-[#140409] border hairline space-y-4"
                  >
                    <h3 className="font-display text-2xl text-[#F3EAD8]">Add Portfolio Project</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        required
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        placeholder="Project title"
                        className="bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                      <select
                        value={projSeg}
                        onChange={(e) => setProjSeg(e.target.value)}
                        className="bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      >
                        <option>Residential</option>
                        <option>Commercial</option>
                      </select>
                      <input
                        value={projLoc}
                        onChange={(e) => setProjLoc(e.target.value)}
                        placeholder="Location"
                        className="bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                      <input
                        value={projArea}
                        onChange={(e) => setProjArea(e.target.value)}
                        placeholder="Area (e.g., 4,200 sq. ft.)"
                        className="bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                    </div>
                    <input
                      value={projScope}
                      onChange={(e) => setProjScope(e.target.value)}
                      placeholder="Deliverables scope"
                      className="w-full bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        required
                        value={projImg}
                        onChange={(e) => setProjImg(e.target.value)}
                        placeholder="Project image URL"
                        className="flex-1 min-w-[200px] bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                      />
                      <label className="px-4 py-2 border hairline text-xs text-[#E8CF8F] cursor-pointer hover:bg-[#5C101C]">
                        Upload Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileUpload(f, 'portfolio', projTitle || f.name, (url) => setProjImg(url));
                          }}
                        />
                      </label>
                    </div>
                    <textarea
                      required
                      rows={2}
                      value={projDesc}
                      onChange={(e) => setProjDesc(e.target.value)}
                      placeholder="Architectural description..."
                      className="w-full bg-[#1C060C] border hairline px-3.5 py-2 text-xs text-[#F3EAD8]"
                    />
                    <button type="submit" disabled={busy} className="btn btn-gold">
                      Publish Portfolio Site
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {projects.map((pr) => (
                      <div key={pr.id} className="p-3 bg-[#140409] border hairline-soft flex items-center gap-3">
                        <img src={pr.image_url} alt={pr.title} className="w-12 h-12 object-cover border hairline" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#F3EAD8] truncate">{pr.title}</p>
                          <p className="text-[11px] text-[#B3A493]">{pr.segment} · {pr.location}</p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deleteProject(pr.id);
                            await onRefreshData();
                            notify('Deleted project.');
                          }}
                          className="p-2 text-[#B3A493] hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: CLIENT INQUIRIES */}
              {tab === 'inquiries' && (
                <div className="space-y-4">
                  <h3 className="font-display text-2xl text-[#F3EAD8]">Client Consultation &amp; Quote Leads</h3>
                  {inquiries.length === 0 ? (
                    <p className="text-sm text-[#B3A493]">No consultation requests submitted yet.</p>
                  ) : (
                    inquiries.map((inq) => (
                      <div key={inq.id} className="p-5 bg-[#140409] border hairline space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="font-display text-lg text-[#F3EAD8]">{inq.client_name}</p>
                            <p className="text-xs text-[#C9A24B]">
                              {inq.phone} {inq.email ? `· ${inq.email}` : ''} · {inq.city}
                            </p>
                          </div>
                          <select
                            value={inq.status}
                            onChange={async (e) => {
                              const nextStatus = e.target.value;
                              await api.updateInquiryStatus(inq.id, nextStatus);
                              setInquiries((prev) =>
                                prev.map((row) => (row.id === inq.id ? { ...row, status: nextStatus } : row))
                              );
                              notify(`Lead marked as ${nextStatus}`);
                            }}
                            className="bg-[#1C060C] border hairline px-3 py-1.5 text-xs text-[#E8CF8F]"
                          >
                            <option>New</option>
                            <option>Contacted</option>
                            <option>Site Visit</option>
                            <option>Proposal Sent</option>
                          </select>
                        </div>
                        <p className="text-xs text-[#B3A493]">
                          Scope: <span className="text-[#F3EAD8]">{inq.project_type}</span> · Budget:{' '}
                          <span className="text-[#F3EAD8]">{inq.budget_tier}</span>
                        </p>
                        {inq.message && <p className="text-xs text-[#F3EAD8]/85 pt-1">{inq.message}</p>}
                        {inq.moodboard_items.length > 0 && (
                          <p className="text-[11px] text-[#E8CF8F]">
                            Shortlisted: {inq.moodboard_items.map((m) => m.title).join(', ')}
                          </p>
                        )}
                        {inq.estimator_summary && (
                          <p className="text-[11px] text-[#C9A24B]">
                            Estimator: {inq.estimator_summary.spaceType} · {inq.estimator_summary.areaSqft} sq. ft. · ₹
                            {(inq.estimator_summary.estimateMin / 100000).toFixed(2)}L–₹
                            {(inq.estimator_summary.estimateMax / 100000).toFixed(2)}L
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
