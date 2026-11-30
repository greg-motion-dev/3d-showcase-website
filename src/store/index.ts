import { create } from "zustand";

interface ProductState {
  color: string;
  setColor: (color: string) => void;
  scale: number;
  setScale: (scale: number) => void;
  texture: string;
  setTexture: (texture: string) => void;
  reset: () => void;
}

const useProductStore = create<ProductState>((set) => ({
  color: "#2e2c2e",
  setColor: (color) => set({ color }),
  scale: 0.08,
  setScale: (scale) => set({ scale }),

  texture: "/videos/feature-1.720p.mp4",
  setTexture: (texture) => set({ texture }),
  reset: () =>
    set({ color: "#2e2c2c", scale: 0.08, texture: "/videos/feature-1.720p.mp4" }),
}));

export default useProductStore;
