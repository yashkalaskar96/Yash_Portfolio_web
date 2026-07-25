import { create } from "zustand";

type UIState = {
  isMobileNavOpen: boolean;
  isResumeModalOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  toggleMobileNav: () => void;
  setResumeModalOpen: (open: boolean) => void;
};

export const useUIStore = create<UIState>((set) => ({
  isMobileNavOpen: false,
  isResumeModalOpen: false,
  setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),
  toggleMobileNav: () =>
    set((state) => ({ isMobileNavOpen: !state.isMobileNavOpen })),
  setResumeModalOpen: (open) => set({ isResumeModalOpen: open }),
}));
