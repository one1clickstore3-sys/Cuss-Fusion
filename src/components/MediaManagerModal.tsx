import React, { useState, useRef } from 'react';
import { useMedia, MediaTargetType } from '../context/MediaContext';
import { CURATED_IMAGE_PRESETS } from '../data';
import { Language, GalleryItem, GalleryCategory } from '../types';
import {
  X,
  Upload,
  Link,
  Image as ImageIcon,
  Sparkles,
  RotateCcw,
  Check,
  Trash2,
  Plus,
  Edit3,
  Layers,
  Factory,
  Droplet,
  ExternalLink,
  AlertCircle,
  Eye
} from 'lucide-react';

interface MediaManagerModalProps {
  language: Language;
}

export const MediaManagerModal: React.FC<MediaManagerModalProps> = ({ language }) => {
  const {
    mediaState,
    isMediaModalOpen,
    activeMediaTarget,
    activeGalleryItemId,
    closeMediaModal,
    openMediaModal,
    setLogoImage,
    setProductImage,
    setFactoryImage,
    setCustomBrandingImage,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    resetAllToDefault,
    resetSpecificMedia,
    processUploadedFile,
  } = useMedia();

  const isUrdu = language === 'ur';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<MediaTargetType>(activeMediaTarget || 'gallery');
  const [urlInput, setUrlInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Gallery item editor form state
  const [isEditingGalleryItem, setIsEditingGalleryItem] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [galleryForm, setGalleryForm] = useState<{
    title: string;
    urduTitle: string;
    category: 'facility' | 'lab' | 'products' | 'branding' | 'fleet';
    url: string;
    caption: string;
    urduCaption: string;
    badge: string;
  }>({
    title: '',
    urduTitle: '',
    category: 'facility',
    url: '',
    caption: '',
    urduCaption: '',
    badge: '',
  });

  // Sync activeTab whenever modal opens with a specific target
  React.useEffect(() => {
    if (isMediaModalOpen && activeMediaTarget) {
      setActiveTab(activeMediaTarget);
    }
  }, [isMediaModalOpen, activeMediaTarget]);

  // If opened for a specific gallery item, load into form
  React.useEffect(() => {
    if (isMediaModalOpen && activeGalleryItemId) {
      const item = mediaState.galleryItems.find((g) => g.id === activeGalleryItemId);
      if (item) {
        setEditingItemId(item.id);
        setGalleryForm({
          title: item.title,
          urduTitle: item.urduTitle || '',
          category: item.category,
          url: item.url,
          caption: item.caption,
          urduCaption: item.urduCaption || '',
          badge: item.badge || '',
        });
        setIsEditingGalleryItem(true);
      }
    }
  }, [isMediaModalOpen, activeGalleryItemId, mediaState.galleryItems]);

  if (!isMediaModalOpen) return null;

  const showStatus = (text: string, type: 'success' | 'error' = 'success') => {
    setStatusMessage({ text, type });
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessing(true);
      const dataUrl = await processUploadedFile(file);

      if (activeTab === 'logo') {
        setLogoImage(dataUrl, 'custom-image');
        showStatus('Custom Logo uploaded and applied successfully!');
      } else if (activeTab === 'zeyno') {
        setProductImage('zeyno', dataUrl);
        showStatus('ZEYNO Mineral Water photo updated!');
      } else if (activeTab === 'elora') {
        setProductImage('elora', dataUrl);
        showStatus('ELORA Luxury Water photo updated!');
      } else if (activeTab === 'factory') {
        setFactoryImage(dataUrl);
        showStatus('Factory cleanroom photo updated!');
      } else if (activeTab === 'branding') {
        setCustomBrandingImage(dataUrl);
        showStatus('Custom branding showcase photo updated!');
      } else if (activeTab === 'gallery') {
        if (isEditingGalleryItem) {
          setGalleryForm((prev) => ({ ...prev, url: dataUrl }));
        } else {
          // Add as new gallery item directly
          addGalleryItem({
            title: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ') || 'New Photo',
            urduTitle: 'نئی تصویر',
            category: 'facility',
            url: dataUrl,
            caption: 'Uploaded by CUSS FUSION admin.',
            urduCaption: 'انتظامیہ کی طرف سے اپ لوڈ کردہ تصویر۔',
            badge: 'New Upload',
          });
          showStatus('New photo added to the gallery!');
        }
      }
    } catch (err: any) {
      showStatus(err?.message || 'Failed to process image file.', 'error');
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleApplyUrl = () => {
    if (!urlInput.trim()) return;
    const url = urlInput.trim();

    if (activeTab === 'logo') {
      setLogoImage(url, 'custom-image');
      showStatus('Custom Logo URL applied!');
    } else if (activeTab === 'zeyno') {
      setProductImage('zeyno', url);
      showStatus('ZEYNO photo URL applied!');
    } else if (activeTab === 'elora') {
      setProductImage('elora', url);
      showStatus('ELORA photo URL applied!');
    } else if (activeTab === 'factory') {
      setFactoryImage(url);
      showStatus('Factory photo URL applied!');
    } else if (activeTab === 'branding') {
      setCustomBrandingImage(url);
      showStatus('Branding photo URL applied!');
    } else if (activeTab === 'gallery') {
      if (isEditingGalleryItem) {
        setGalleryForm((prev) => ({ ...prev, url }));
      } else {
        addGalleryItem({
          title: 'Custom Curated Photo',
          urduTitle: 'تصویر',
          category: 'products',
          url,
          caption: 'High-resolution photography.',
          urduCaption: 'اعلیٰ کوالٹی تصویر۔',
          badge: 'Verified',
        });
        showStatus('Photo added to gallery!');
      }
    }
    setUrlInput('');
  };

  const handleSaveGalleryForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.url) {
      showStatus('Please provide an image file or URL', 'error');
      return;
    }

    if (editingItemId) {
      updateGalleryItem(editingItemId, galleryForm);
      showStatus('Gallery item updated successfully!');
    } else {
      addGalleryItem({
        title: galleryForm.title || 'CUSS FUSION Facility Photo',
        urduTitle: galleryForm.urduTitle || 'فیکٹری تصویر',
        category: galleryForm.category,
        url: galleryForm.url,
        caption: galleryForm.caption || 'Verified high-resolution asset.',
        urduCaption: galleryForm.urduCaption || 'تصدیق شدہ تصویر۔',
        badge: galleryForm.badge || 'Verified',
      });
      showStatus('New photo added to gallery!');
    }

    setIsEditingGalleryItem(false);
    setEditingItemId(null);
  };

  const handleEditGalleryClick = (item: GalleryItem) => {
    setEditingItemId(item.id);
    setGalleryForm({
      title: item.title,
      urduTitle: item.urduTitle || '',
      category: item.category,
      url: item.url,
      caption: item.caption,
      urduCaption: item.urduCaption || '',
      badge: item.badge || '',
    });
    setIsEditingGalleryItem(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white font-display flex items-center gap-2">
                <span>{isUrdu ? 'فوٹو اور گیلری اسٹوڈیو' : 'Photo & Media Customizer'}</span>
                <span className="text-[10px] bg-sky-500/20 text-sky-300 font-mono px-2 py-0.5 rounded-full border border-sky-500/30">
                  Live Editor
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                {isUrdu 
                  ? 'لوگو، پروڈکٹ کی بوتلیں، فیکٹری اور گیلری کی تصاویر کو مینوئلی تبدیل یا اپ لوڈ کریں' 
                  : 'Manually change or upload brand logo, bottle photos, cleanroom facility, and gallery'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={closeMediaModal}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 sm:px-6 pt-3 border-b border-slate-800 flex items-center gap-2 overflow-x-auto shrink-0 bg-slate-950/40 scrollbar-none">
          <button
            onClick={() => { setActiveTab('gallery'); setIsEditingGalleryItem(false); }}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all border-b-2 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'gallery'
                ? 'border-sky-400 text-sky-400 bg-sky-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isUrdu ? 'فوٹو گیلری' : 'Photo Gallery'}</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300">
              {mediaState.galleryItems.length}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab('logo'); setIsEditingGalleryItem(false); }}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all border-b-2 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'logo'
                ? 'border-sky-400 text-sky-400 bg-sky-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Droplet className="w-3.5 h-3.5" />
            <span>{isUrdu ? 'برانڈ لوگو' : 'Company Logo'}</span>
            {mediaState.customLogoUrl && (
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            )}
          </button>

          <button
            onClick={() => { setActiveTab('zeyno'); setIsEditingGalleryItem(false); }}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all border-b-2 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'zeyno'
                ? 'border-sky-400 text-sky-400 bg-sky-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Droplet className="w-3.5 h-3.5 text-sky-400" />
            <span>ZEYNO Bottle</span>
          </button>

          <button
            onClick={() => { setActiveTab('elora'); setIsEditingGalleryItem(false); }}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all border-b-2 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'elora'
                ? 'border-yellow-400 text-yellow-400 bg-yellow-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>ELORA Bottle</span>
          </button>

          <button
            onClick={() => { setActiveTab('factory'); setIsEditingGalleryItem(false); }}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all border-b-2 flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'factory'
                ? 'border-sky-400 text-sky-400 bg-sky-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Factory className="w-3.5 h-3.5" />
            <span>Plant Cleanroom</span>
          </button>
        </div>

        {/* Status Notification */}
        {statusMessage && (
          <div className={`px-6 py-2.5 text-xs font-bold flex items-center justify-between shrink-0 ${
            statusMessage.type === 'success' ? 'bg-emerald-950/80 text-emerald-300 border-b border-emerald-800' : 'bg-rose-950/80 text-rose-300 border-b border-rose-800'
          }`}>
            <div className="flex items-center gap-2">
              {statusMessage.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{statusMessage.text}</span>
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {/* Upload & Direct URL Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/50 p-4 rounded-2xl border border-slate-800">
            {/* File Upload Button */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-sky-400" />
                <span>{isUrdu ? 'اپنے فون یا کمپیوٹر سے تصویر منتخب کریں:' : 'Upload from Computer or Phone:'}</span>
              </label>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/png, image/jpeg, image/webp, image/svg+xml"
                className="hidden"
                id="media-file-input"
              />
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-slate-700 hover:border-sky-500 bg-slate-900/60 hover:bg-sky-950/30 text-slate-300 hover:text-white transition-all text-xs font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Upload className="w-4 h-4 text-sky-400" />
                <span>{isProcessing ? 'Processing Image...' : 'Browse Image File (PNG, JPG, WEBP)'}</span>
              </button>
            </div>

            {/* Paste URL */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
                <Link className="w-3.5 h-3.5 text-sky-400" />
                <span>{isUrdu ? 'یا براہ راست ویب لنک (URL) چسپاں کریں:' : 'Or Paste Direct Image Web Link:'}</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                />
                <button
                  type="button"
                  onClick={handleApplyUrl}
                  disabled={!urlInput.trim()}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold disabled:opacity-40 transition-all cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* ========================================================
              TAB 1: LOGO MANAGER
             ======================================================== */}
          {activeTab === 'logo' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                <div>
                  <h3 className="text-sm font-bold text-white mb-1">Active Logo Preview</h3>
                  <p className="text-xs text-slate-400 mb-4">
                    {mediaState.customLogoUrl && mediaState.logoMode === 'custom-image'
                      ? 'Currently using custom uploaded image logo.'
                      : 'Currently using standard CUSS FUSION 5-droplet vector crest.'}
                  </p>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setLogoImage(null, 'vector')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        mediaState.logoMode === 'vector'
                          ? 'border-sky-500 bg-sky-500/20 text-sky-300'
                          : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                      }`}
                    >
                      Default Vector Crest
                    </button>
                    {mediaState.customLogoUrl && (
                      <button
                        type="button"
                        onClick={() => setLogoImage(mediaState.customLogoUrl, 'custom-image')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          mediaState.logoMode === 'custom-image'
                            ? 'border-sky-500 bg-sky-500/20 text-sky-300'
                            : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                      >
                        Custom Upload
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-center min-h-[120px]">
                  {mediaState.customLogoUrl && mediaState.logoMode === 'custom-image' ? (
                    <img 
                      src={mediaState.customLogoUrl} 
                      alt="Custom Logo" 
                      className="max-h-20 object-contain drop-shadow-md" 
                    />
                  ) : (
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-2">
                        <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
                          <path d="M36 94C32 78 37 56 54 40C49 56 48 76 42 94C40 98 37 98 36 94Z" fill="#00b4d8" />
                          <path d="M56 100C52 74 58 44 66 22C72 44 68 74 62 100C60 105 57 105 56 100Z" fill="#0284c7" />
                          <path d="M68 54C78 38 88 28 98 20C93 32 86 46 76 56C72 59 67 57 68 54Z" fill="#ff8500" />
                          <path d="M74 74C86 62 96 52 106 44C99 56 91 68 81 78C76 81 72 78 74 74Z" fill="#22c55e" />
                          <path d="M75 94C88 84 99 78 106 73C96 85 87 96 79 101C75 104 72 99 75 94Z" fill="#fb923c" />
                        </svg>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">CUSS FUSION Crest (Vector)</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Logo Presets */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  Curated Logo Presets
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {CURATED_IMAGE_PRESETS.logos.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (preset.url) {
                          setLogoImage(preset.url, 'custom-image');
                          showStatus(`Applied ${preset.name}`);
                        } else {
                          setLogoImage(null, 'vector');
                          showStatus('Reset to Official Vector Logo');
                        }
                      }}
                      className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-sky-500 text-left transition-all group cursor-pointer"
                    >
                      <div className="aspect-square rounded-xl bg-slate-900 mb-2 overflow-hidden flex items-center justify-center p-2">
                        {preset.url ? (
                          <img src={preset.url} alt={preset.name} className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-xs font-bold text-sky-400 font-mono">CUSS FUSION</span>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-slate-300 group-hover:text-white line-clamp-1">
                        {preset.name}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 2: ZEYNO BOTTLE
             ======================================================== */}
          {activeTab === 'zeyno' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                <div className="sm:col-span-4 aspect-4/3 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 relative">
                  <img
                    src={mediaState.zeynoImage}
                    alt="ZEYNO Active Bottle"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 left-2 bg-sky-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    Active ZEYNO
                  </span>
                </div>

                <div className="sm:col-span-8 space-y-3">
                  <h3 className="text-base font-bold text-white font-display">ZEYNO Mineral Water Bottle Photo</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    This photo is displayed across the Hero section, Products showcase, Quick Order modals, and subscription boxes.
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => resetSpecificMedia('zeyno')}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset to Default ZEYNO Bottle</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottle Presets */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  Curated Bottle Photography Presets
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {CURATED_IMAGE_PRESETS.products.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setProductImage('zeyno', preset.url);
                        showStatus(`Applied ${preset.name} to ZEYNO`);
                      }}
                      className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-sky-500 text-left transition-all group cursor-pointer"
                    >
                      <div className="aspect-4/3 rounded-xl bg-slate-900 mb-2 overflow-hidden">
                        <img src={preset.url} alt={preset.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <p className="text-xs font-semibold text-slate-300 group-hover:text-white line-clamp-1">
                        {preset.name}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 3: ELORA BOTTLE
             ======================================================== */}
          {activeTab === 'elora' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center bg-slate-950/60 p-5 rounded-2xl border border-yellow-500/20">
                <div className="sm:col-span-4 aspect-4/3 rounded-2xl overflow-hidden bg-slate-900 border border-yellow-500/30 relative">
                  <img
                    src={mediaState.eloraImage}
                    alt="ELORA Luxury Bottle"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 left-2 bg-yellow-500 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded">
                    Active ELORA
                  </span>
                </div>

                <div className="sm:col-span-8 space-y-3">
                  <h3 className="text-base font-bold text-white font-luxury tracking-wide">ELORA Luxury Alkaline Bottle Photo</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    This photo displays the royal blue arched label with pH 8.8+ alkaline presentation for the upcoming luxury release.
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => resetSpecificMedia('elora')}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset to Default ELORA Bottle</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottle Presets */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  Curated Luxury Water Presets
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {CURATED_IMAGE_PRESETS.products.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setProductImage('elora', preset.url);
                        showStatus(`Applied ${preset.name} to ELORA`);
                      }}
                      className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-yellow-500 text-left transition-all group cursor-pointer"
                    >
                      <div className="aspect-4/3 rounded-xl bg-slate-900 mb-2 overflow-hidden">
                        <img src={preset.url} alt={preset.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <p className="text-xs font-semibold text-slate-300 group-hover:text-white line-clamp-1">
                        {preset.name}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 4: PLANT & CLEANROOM FACILITY
             ======================================================== */}
          {activeTab === 'factory' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                <div className="sm:col-span-5 aspect-16/9 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 relative">
                  <img
                    src={mediaState.factoryImage}
                    alt="Peshawar Plant Cleanroom"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 left-2 bg-sky-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    Plant #01 Peshawar
                  </span>
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <h3 className="text-base font-bold text-white font-display">Automated Bottling Line & Cleanroom</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    This photo highlights CUSS FUSION's touchless Class 10,000 industrial cleanroom at Hayatabad Industrial Estate.
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => resetSpecificMedia('factory')}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset to Original Cleanroom Photo</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Facility Presets */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  Curated Facility & Lab Presets
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {CURATED_IMAGE_PRESETS.facilities.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setFactoryImage(preset.url);
                        showStatus(`Applied ${preset.name}`);
                      }}
                      className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-sky-500 text-left transition-all group cursor-pointer"
                    >
                      <div className="aspect-16/9 rounded-xl bg-slate-900 mb-2 overflow-hidden">
                        <img src={preset.url} alt={preset.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <p className="text-xs font-semibold text-slate-300 group-hover:text-white line-clamp-1">
                        {preset.name}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB 5: FULL PHOTO GALLERY MANAGER
             ======================================================== */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              {/* Add / Edit Form Card */}
              {isEditingGalleryItem ? (
                <form onSubmit={handleSaveGalleryForm} className="bg-slate-950/80 p-5 rounded-2xl border border-sky-500/30 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Edit3 className="w-4 h-4 text-sky-400" />
                      <span>{editingItemId ? 'Edit Gallery Photo' : 'Add New Gallery Photo'}</span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => { setIsEditingGalleryItem(false); setEditingItemId(null); }}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">English Title</label>
                      <input
                        type="text"
                        value={galleryForm.title}
                        onChange={(e) => setGalleryForm((p) => ({ ...p, title: e.target.value }))}
                        placeholder="e.g. Automated Sealing Station"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Urdu Title (اردو عنوان)</label>
                      <input
                        type="text"
                        dir="rtl"
                        value={galleryForm.urduTitle}
                        onChange={(e) => setGalleryForm((p) => ({ ...p, urduTitle: e.target.value }))}
                        placeholder="مثال: خودکار سیلنگ پلانٹ"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500 font-urdu"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Category</label>
                      <select
                        value={galleryForm.category}
                        onChange={(e) => setGalleryForm((p) => ({ ...p, category: e.target.value as any }))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500 cursor-pointer"
                      >
                        <option value="facility">🏭 Plant & Cleanroom Facility</option>
                        <option value="products">💎 Mineral Water Products (ZEYNO & ELORA)</option>
                        <option value="lab">🔬 Lab Testing & Water Quality</option>
                        <option value="branding">✨ Custom Private Label Bottles</option>
                        <option value="fleet">🚚 Express Delivery Fleet</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">Badge Tag</label>
                      <input
                        type="text"
                        value={galleryForm.badge}
                        onChange={(e) => setGalleryForm((p) => ({ ...p, badge: e.target.value }))}
                        placeholder="e.g. Plant #01 Peshawar"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-300 mb-1">Image URL or Base64</label>
                      <input
                        type="text"
                        value={galleryForm.url}
                        onChange={(e) => setGalleryForm((p) => ({ ...p, url: e.target.value }))}
                        placeholder="https://..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                        required
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-300 mb-1">English Caption</label>
                      <textarea
                        rows={2}
                        value={galleryForm.caption}
                        onChange={(e) => setGalleryForm((p) => ({ ...p, caption: e.target.value }))}
                        placeholder="Brief description of this photo..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => { setIsEditingGalleryItem(false); setEditingItemId(null); }}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 text-slate-300 hover:bg-slate-700 transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{editingItemId ? 'Save Changes' : 'Add Photo'}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white">Live Gallery Photos ({mediaState.galleryItems.length})</h3>
                    <p className="text-xs text-slate-400">Click edit on any photo to swap its picture or update captions.</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => resetSpecificMedia('gallery')}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset All</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingItemId(null);
                        setGalleryForm({
                          title: '',
                          urduTitle: '',
                          category: 'facility',
                          url: '',
                          caption: '',
                          urduCaption: '',
                          badge: 'Featured',
                        });
                        setIsEditingGalleryItem(true);
                      }}
                      className="px-4 py-1.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add New Photo</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Gallery Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mediaState.galleryItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col justify-between group hover:border-sky-500/50 transition-all"
                  >
                    <div className="aspect-16/10 relative overflow-hidden bg-slate-900">
                      <img
                        src={item.url}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {item.badge && (
                        <span className="absolute top-2 left-2 bg-slate-900/90 backdrop-blur-xs text-sky-400 border border-slate-700 text-[9px] font-bold px-2 py-0.5 rounded-md">
                          {item.badge}
                        </span>
                      )}
                      <span className="absolute bottom-2 right-2 bg-slate-900/90 text-slate-300 text-[9px] font-mono uppercase px-1.5 py-0.5 rounded">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-3.5 flex flex-col justify-between flex-1">
                      <div>
                        <h4 className="text-xs font-bold text-white line-clamp-1 mb-1">{item.title}</h4>
                        <p className="text-[11px] text-slate-400 line-clamp-2">{item.caption}</p>
                      </div>

                      <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-800/80">
                        <span className="text-[9px] font-mono text-slate-400">ID: {item.id}</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleEditGalleryClick(item)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-sky-600 text-slate-300 hover:text-white transition-all cursor-pointer"
                            title="Edit Photo & Text"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Delete photo "${item.title}"?`)) {
                                deleteGalleryItem(item.id);
                                showStatus('Photo deleted from gallery');
                              }
                            }}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white transition-all cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => {
              if (confirm('Reset all photos, logos, and gallery items to original defaults?')) {
                resetAllToDefault();
                showStatus('All media reset to original default state');
              }
            }}
            className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isUrdu ? 'تمام تصاویر کو اصل حالت پر بحال کریں' : 'Reset Everything to Default'}</span>
          </button>

          <button
            type="button"
            onClick={closeMediaModal}
            className="px-6 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-lg shadow-sky-900/30 transition-all cursor-pointer"
          >
            {isUrdu ? 'مکمل ہوگیا' : 'Done & Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
