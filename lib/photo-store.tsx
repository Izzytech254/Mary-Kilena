'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

export interface StoredPhoto {
  slotId: string;
  dataUrl: string;
  fileName: string;
  uploadedAt: string;
}

interface PhotoStoreContextValue {
  photos: Record<string, StoredPhoto>;
  hydrated: boolean;
  uploadMode: boolean;
  setUploadMode: (value: boolean) => void;
  isManagerOpen: boolean;
  setManagerOpen: (value: boolean) => void;
  uploadPhoto: (slotId: string, file: File) => Promise<void>;
  removePhoto: (slotId: string) => Promise<void>;
  clearAllPhotos: () => Promise<void>;
  uploadedCount: number;
}

const DB_NAME = 'hon_mary_kilena_media_db';
const STORE_NAME = 'photo_slots';
const DB_VERSION = 1;

function openMediaDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'slotId' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readAllPhotosFromDB(): Promise<Record<string, StoredPhoto>> {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => {
      const map: Record<string, StoredPhoto> = {};
      for (const item of req.result as StoredPhoto[]) {
        if (item?.slotId && item?.dataUrl) {
          map[item.slotId] = item;
        }
      }
      resolve(map);
    };
    req.onerror = () => reject(req.error);
  });
}

async function savePhotoToDB(photo: StoredPhoto): Promise<void> {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(photo);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deletePhotoFromDB(slotId: string): Promise<void> {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(slotId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function clearPhotosFromDB(): Promise<void> {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

const PhotoStoreContext = createContext<PhotoStoreContextValue | null>(null);

export function PhotoStoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [photos, setPhotos] = useState<Record<string, StoredPhoto>>({});
  const [hydrated, setHydrated] = useState(false);
  const [uploadMode, setUploadMode] = useState(false);
  const [isManagerOpen, setManagerOpen] = useState(false);

  useEffect(() => {
    let active = true;
    readAllPhotosFromDB()
      .then((loaded) => {
        if (active) {
          setPhotos(loaded);
          setHydrated(true);
        }
      })
      .catch(() => {
        if (active) {
          setHydrated(true);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const uploadPhoto = useCallback(async (slotId: string, file: File) => {
    if (!file.type.startsWith('image/')) {
      throw new Error('Please choose a valid image file (JPG, PNG, or WebP).');
    }
    const maxBytes = 15 * 1024 * 1024;
    if (file.size > maxBytes) {
      throw new Error('Image size must be 15 MB or smaller.');
    }
    const dataUrl = await readFileAsDataUrl(file);
    const entry: StoredPhoto = {
      slotId,
      dataUrl,
      fileName: file.name,
      uploadedAt: new Date().toISOString(),
    };
    try {
      await savePhotoToDB(entry);
    } catch {
      // Keep in-memory state if storage is restricted
    }
    setPhotos((prev) => ({ ...prev, [slotId]: entry }));
  }, []);

  const removePhoto = useCallback(async (slotId: string) => {
    try {
      await deletePhotoFromDB(slotId);
    } catch {
      // Ignore storage errors
    }
    setPhotos((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  }, []);

  const clearAllPhotos = useCallback(async () => {
    try {
      await clearPhotosFromDB();
    } catch {
      // Ignore storage errors
    }
    setPhotos({});
  }, []);

  const uploadedCount = Object.keys(photos).length;

  return (
    <PhotoStoreContext.Provider
      value={{
        photos,
        hydrated,
        uploadMode,
        setUploadMode,
        isManagerOpen,
        setManagerOpen,
        uploadPhoto,
        removePhoto,
        clearAllPhotos,
        uploadedCount,
      }}
    >
      {children}
    </PhotoStoreContext.Provider>
  );
}

export function usePhotoStore() {
  const ctx = useContext(PhotoStoreContext);
  if (!ctx) {
    throw new Error('usePhotoStore must be used inside PhotoStoreProvider');
  }
  return ctx;
}
