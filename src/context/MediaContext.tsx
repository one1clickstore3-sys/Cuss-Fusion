import React, { createContext, useContext, useState, useEffect } from 'react';
import { GalleryItem, MediaState } from '../types';
import { INITIAL_GALLERY_PHOTOS } from '../data';

const STORAGE_KEY = 'cussfusion_media_state_v2';

const DEFAULT_MEDIA_STATE: MediaState = {
  customLogoUrl: null,
  logoMode: 'vector',
  zeynoImage: '/src/assets/images/zeyno_bottle_1787208952464.jpg',
  eloraImage: '/src/assets/images/aloura_bottle_1787208965764.jpg',
  factoryImage: '/src/assets/images/factory_facility_1787208979102.jpg',
  customBrandingImage: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=1000&q=80',
  galleryItems: INITIAL_GALLERY_PHOTOS,
};

export type MediaTargetType = 'logo' | 'zeyno' | 'elora' | 'factory' | 'branding' | 'gallery';

interface MediaContextType {
  mediaState: MediaState;
  isMediaModalOpen: boolean;
  activeMediaTarget: MediaTargetType;
  activeGalleryItemId: string | null;
  openMediaModal: (target?: MediaTargetType, galleryItemId?: string) => void;
  closeMediaModal: () => void;
  setLogoImage: (url: string | null, mode?: 'vector' | 'custom-image') => void;
  setProductImage: (productId: 'zeyno' | 'elora', url: string) => void;
  setFactoryImage: (url: string) => void;
  setCustomBrandingImage: (url: string) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  updateGalleryItem: (id: string, updates: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;
  resetAllToDefault: () => void;
  resetSpecificMedia: (target: MediaTargetType) => void;
  processUploadedFile: (file: File) => Promise<string>;
}

const MediaContext = createContext<MediaContextType | undefined>(undefined);

export const MediaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mediaState, setMediaState] = useState<MediaState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_MEDIA_STATE,
          ...parsed,
          galleryItems: Array.isArray(parsed.galleryItems) && parsed.galleryItems.length > 0
            ? parsed.galleryItems
            : INITIAL_GALLERY_PHOTOS,
        };
      }
    } catch (e) {
      console.warn('Failed to load media state from storage', e);
    }
    return DEFAULT_MEDIA_STATE;
  });

  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [activeMediaTarget, setActiveMediaTarget] = useState<MediaTargetType>('gallery');
  const [activeGalleryItemId, setActiveGalleryItemId] = useState<string | null>(null);

  // Save to localStorage whenever media state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mediaState));
    } catch (e) {
      console.warn('Could not save media state to localStorage', e);
    }
  }, [mediaState]);

  const openMediaModal = (target: MediaTargetType = 'gallery', galleryItemId?: string) => {
    setActiveMediaTarget(target);
    setActiveGalleryItemId(galleryItemId || null);
    setIsMediaModalOpen(true);
  };

  const closeMediaModal = () => {
    setIsMediaModalOpen(false);
  };

  // Helper to convert uploaded File into an optimized Data URL
  const processUploadedFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!file.type.startsWith('image/')) {
        reject(new Error('Selected file is not an image.'));
        return;
      }

      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        const img = new Image();
        img.onload = () => {
          // Offscreen canvas compression
          const maxDim = 1400;
          let width = img.width;
          let height = img.height;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
            resolve(dataUrl);
          } else {
            resolve(readerEvent.target?.result as string);
          }
        };
        img.onerror = () => resolve(readerEvent.target?.result as string);
        img.src = readerEvent.target?.result as string;
      };
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  };

  const setLogoImage = (url: string | null, mode?: 'vector' | 'custom-image') => {
    setMediaState((prev) => ({
      ...prev,
      customLogoUrl: url,
      logoMode: mode || (url ? 'custom-image' : 'vector'),
    }));
  };

  const setProductImage = (productId: 'zeyno' | 'elora', url: string) => {
    setMediaState((prev) => ({
      ...prev,
      [productId === 'zeyno' ? 'zeynoImage' : 'eloraImage']: url,
      // Also sync matching gallery item if it exists
      galleryItems: prev.galleryItems.map((item) => {
        if (productId === 'zeyno' && item.id === 'gal-2') {
          return { ...item, url };
        }
        if (productId === 'elora' && item.id === 'gal-3') {
          return { ...item, url };
        }
        return item;
      }),
    }));
  };

  const setFactoryImage = (url: string) => {
    setMediaState((prev) => ({
      ...prev,
      factoryImage: url,
      galleryItems: prev.galleryItems.map((item) => 
        item.id === 'gal-1' ? { ...item, url } : item
      ),
    }));
  };

  const setCustomBrandingImage = (url: string) => {
    setMediaState((prev) => ({
      ...prev,
      customBrandingImage: url,
    }));
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = {
      ...item,
      id: `custom-gal-${Date.now()}`,
    };
    setMediaState((prev) => ({
      ...prev,
      galleryItems: [newItem, ...prev.galleryItems],
    }));
  };

  const updateGalleryItem = (id: string, updates: Partial<GalleryItem>) => {
    setMediaState((prev) => ({
      ...prev,
      galleryItems: prev.galleryItems.map((item) => 
        item.id === id ? { ...item, ...updates } : item
      ),
      // If updating factory or bottle gallery item, sync primary state
      ...(id === 'gal-1' && updates.url ? { factoryImage: updates.url } : {}),
      ...(id === 'gal-2' && updates.url ? { zeynoImage: updates.url } : {}),
      ...(id === 'gal-3' && updates.url ? { eloraImage: updates.url } : {}),
    }));
  };

  const deleteGalleryItem = (id: string) => {
    setMediaState((prev) => ({
      ...prev,
      galleryItems: prev.galleryItems.filter((item) => item.id !== id),
    }));
  };

  const resetAllToDefault = () => {
    setMediaState(DEFAULT_MEDIA_STATE);
  };

  const resetSpecificMedia = (target: MediaTargetType) => {
    setMediaState((prev) => {
      switch (target) {
        case 'logo':
          return { ...prev, customLogoUrl: null, logoMode: 'vector' };
        case 'zeyno':
          return { ...prev, zeynoImage: DEFAULT_MEDIA_STATE.zeynoImage };
        case 'elora':
          return { ...prev, eloraImage: DEFAULT_MEDIA_STATE.eloraImage };
        case 'factory':
          return { ...prev, factoryImage: DEFAULT_MEDIA_STATE.factoryImage };
        case 'branding':
          return { ...prev, customBrandingImage: DEFAULT_MEDIA_STATE.customBrandingImage };
        case 'gallery':
          return { ...prev, galleryItems: INITIAL_GALLERY_PHOTOS };
        default:
          return prev;
      }
    });
  };

  return (
    <MediaContext.Provider
      value={{
        mediaState,
        isMediaModalOpen,
        activeMediaTarget,
        activeGalleryItemId,
        openMediaModal,
        closeMediaModal,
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
      }}
    >
      {children}
    </MediaContext.Provider>
  );
};

export const useMedia = () => {
  const context = useContext(MediaContext);
  if (!context) {
    throw new Error('useMedia must be used within a MediaProvider');
  }
  return context;
};
