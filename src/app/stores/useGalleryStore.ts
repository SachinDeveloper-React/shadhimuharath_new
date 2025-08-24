import { create } from 'zustand';
import {
  Asset,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';

type PickerFn = typeof launchCamera | typeof launchImageLibrary;

export interface GalleryState {
  selectedIndex: number | null;
  images: (Asset | string | null)[];
  imagesUri: (string | null)[];
  setSelectedIndex: (index: number | null) => void;
  setImages: (images: (Asset | string | null)[]) => void;
  setImagesUri: (uris: (string | null)[]) => void;
  handleImagePick: (pickerFn: PickerFn, onClose?: () => void) => Promise<void>;
}

export const useGalleryStore = create<GalleryState>((set, get) => ({
  selectedIndex: null,
  images: [null, null, null, null, null],
  imagesUri: [null, null, null, null, null],

  setSelectedIndex: index => set({ selectedIndex: index }),
  setImages: images => set({ images }),
  setImagesUri: uris => set({ imagesUri: uris }),

  handleImagePick: async (pickerFn, onClose) => {
    const { selectedIndex, images, imagesUri } = get();
    const result = await pickerFn({ mediaType: 'photo', quality: 0.7 });

    const uri = result.assets?.[0]?.uri;
    if (uri && selectedIndex !== null) {
      const updatedImages = [...images];
      const updatedImagesURI = [...imagesUri];

      updatedImages[selectedIndex] = result.assets?.[0] ?? null;
      updatedImagesURI[selectedIndex] = result.assets?.[0]?.uri ?? null;

      set({
        images: updatedImages,
        imagesUri: updatedImagesURI,
      });
    }

    if (onClose) onClose();
    set({ selectedIndex: null });
  },
}));
