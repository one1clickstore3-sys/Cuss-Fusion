import React, { useState } from 'react';
import { useMedia } from '../context/MediaContext';
import { Language, GalleryCategory, GalleryItem } from '../types';
import {
  Layers,
  Sparkles,
  Camera,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
  Share2,
  Factory,
  Droplet,
  FlaskConical,
  Truck,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { generateWhatsAppUrl } from '../lib/whatsapp';

interface GallerySectionProps {
  language: Language;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ language }) => {
  const { mediaState, openMediaModal } = useMedia();
  const isUrdu = language === 'ur';

  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: { id: GalleryCategory; label: string; urduLabel: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'All Photos', urduLabel: 'تمام تصاویر', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'facility', label: 'Cleanroom Plant', urduLabel: 'پلانٹ و فیکٹری', icon: <Factory className="w-3.5 h-3.5" /> },
    { id: 'products', label: 'ZEYNO & ELORA', urduLabel: 'پروڈکٹس و بوتلیں', icon: <Droplet className="w-3.5 h-3.5" /> },
    { id: 'lab', label: 'Lab & Purity', urduLabel: 'لیب ٹیسٹنگ', icon: <FlaskConical className="w-3.5 h-3.5" /> },
    { id: 'branding', label: 'Custom Branding', urduLabel: 'کسٹم برانڈنگ', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'fleet', label: 'Delivery Fleet', urduLabel: 'ڈلیوری وینز', icon: <Truck className="w-3.5 h-3.5" /> },
  ];

  const filteredItems = mediaState.galleryItems.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const handlePrevLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const handleNextLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery-section" className="py-16 sm:py-24 relative overflow-hidden bg-slate-950/60 border-t border-slate-800/80">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Camera className="w-3.5 h-3.5" />
              <span>{isUrdu ? 'تصویری جھلکیاں و فیکٹری ٹور' : 'Visual Showcase & Facility Tour'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
              {isUrdu ? (
                <>فیکٹری، پروڈکٹس اور <span className="text-sky-400">کوالٹی گیلری</span></>
              ) : (
                <>Experience Purity in Action: <span className="text-sky-400">Photo Gallery</span></>
              )}
            </h2>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">
              {isUrdu
                ? 'پشاور انڈسٹریل اسٹیٹ میں جدید خودکار بوتلنگ، لیب کوالٹی ٹیسٹنگ، اور کسٹم برانڈنگ کی شفاف جھلکیاں۔'
                : 'Explore our touchless automated bottling cleanroom in Peshawar, PSQCA-verified testing labs, premium mineral water bottles, and custom-branded client editions.'}
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => openMediaModal('gallery')}
              className="px-4 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-sky-900/30 transition-all cursor-pointer group"
              id="open-media-studio-btn"
            >
              <Camera className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              <span>{isUrdu ? 'تصاویر تبدیل کریں / نئی تصویر شامل کریں' : 'Edit Photos & Gallery'}</span>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-900/40 scale-102'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat.icon}
              <span>{isUrdu ? cat.urduLabel : cat.label}</span>
              {cat.id === 'all' ? (
                <span className="text-[10px] bg-slate-800/80 px-1.5 py-0.5 rounded-full text-sky-300">
                  {mediaState.galleryItems.length}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="group relative rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-sky-500/50 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-sky-950/30 cursor-pointer"
            >
              {/* Photo Container */}
              <div className="aspect-4/3 overflow-hidden bg-slate-950 relative">
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Badge Tag */}
                {item.badge && (
                  <span className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-sky-400 border border-slate-700/80 text-[10px] font-bold px-2.5 py-1 rounded-xl shadow">
                    {item.badge}
                  </span>
                )}

                {/* Hover Quick Edit Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openMediaModal('gallery', item.id);
                  }}
                  className="absolute top-3 right-3 p-2 rounded-xl bg-slate-900/90 text-slate-300 hover:text-white hover:bg-sky-600 border border-slate-700 transition-all opacity-0 group-hover:opacity-100 shadow-md cursor-pointer z-10"
                  title="Change this Photo"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>

                {/* Full Screen View Icon */}
                <div className="absolute bottom-3 right-3 p-2 rounded-xl bg-slate-900/80 text-slate-300 group-hover:text-sky-400 backdrop-blur-xs transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Text Meta */}
              <div className="p-4 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-sky-400">
                    {item.category.toUpperCase()}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1 group-hover:text-sky-300 transition-colors line-clamp-1">
                    {isUrdu ? (item.urduTitle || item.title) : item.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {isUrdu ? (item.urduCaption || item.caption) : item.caption}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-800/60 text-[10px] text-slate-500">
                  <span>CUSS FUSION Verified</span>
                  <span className="text-sky-400 font-semibold group-hover:underline">View Full Photo ↗</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add photo prompt banner */}
        <div className="mt-12 p-6 rounded-3xl bg-gradient-to-r from-sky-900/30 via-slate-900/60 to-blue-900/30 border border-sky-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-sky-500/20 text-sky-400 border border-sky-500/30 shrink-0">
              <Camera className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-white">
                {isUrdu ? 'کیا آپ مزید تصاویر شامل کرنا چاہتے ہیں؟' : 'Have New Facility or Bottle Photos to Display?'}
              </h4>
              <p className="text-xs text-slate-400">
                {isUrdu 
                  ? 'آپ کسی بھی وقت نیا لوگو، پروڈکٹ لیبل یا فیکٹری کی جدید تصاویر فوری اپ لوڈ کر سکتے ہیں۔' 
                  : 'Easily upload custom high-resolution photography, new product editions, or company logos anytime.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => openMediaModal('gallery')}
            className="px-5 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-all shadow-md shadow-sky-900/40 whitespace-nowrap cursor-pointer"
          >
            {isUrdu ? '+ نئی تصویر شامل کریں' : '+ Upload Photo Now'}
          </button>
        </div>
      </div>

      {/* ========================================================
          FULLSCREEN LIGHTBOX MODAL
         ======================================================== */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-3 rounded-2xl bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700 transition-all cursor-pointer z-20"
            title="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrevLightbox}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-2xl bg-slate-900/80 text-white hover:bg-sky-600 border border-slate-700 transition-all cursor-pointer z-20"
            title="Previous Photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNextLightbox}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-2xl bg-slate-900/80 text-white hover:bg-sky-600 border border-slate-700 transition-all cursor-pointer z-20"
            title="Next Photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Main Photo Card */}
          <div
            className="max-w-4xl w-full max-h-[90vh] flex flex-col rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Box */}
            <div className="relative aspect-16/10 sm:aspect-16/9 bg-slate-950 flex items-center justify-center overflow-hidden">
              <img
                src={activeLightboxItem.url}
                alt={activeLightboxItem.title}
                className="max-h-[60vh] sm:max-h-[70vh] w-auto max-w-full object-contain"
              />
              {activeLightboxItem.badge && (
                <span className="absolute top-4 left-4 bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-xl shadow-lg">
                  {activeLightboxItem.badge}
                </span>
              )}
            </div>

            {/* Bottom Caption Bar */}
            <div className="p-5 sm:p-6 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-sky-400 font-bold uppercase tracking-widest">
                  {activeLightboxItem.category.toUpperCase()} • PHOTO {(lightboxIndex ?? 0) + 1} OF {filteredItems.length}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white font-display">
                  {isUrdu ? (activeLightboxItem.urduTitle || activeLightboxItem.title) : activeLightboxItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
                  {isUrdu ? (activeLightboxItem.urduCaption || activeLightboxItem.caption) : activeLightboxItem.caption}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => {
                    const item = activeLightboxItem;
                    setLightboxIndex(null);
                    openMediaModal('gallery', item.id);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition-all cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 text-sky-400" />
                  <span>Edit / Swap Photo</span>
                </button>

                <a
                  href={generateWhatsAppUrl(`Hello CUSS FUSION! I am inquiring about photo: "${activeLightboxItem.title}"`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
