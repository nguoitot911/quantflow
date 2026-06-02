import { create } from 'zustand';
import type { Portfolio } from '@quantflow/shared';

interface PortfolioState {
  portfolio: Portfolio | null;
  setPortfolio: (portfolio: Portfolio | null) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolio: null,
  setPortfolio: (portfolio) => set({ portfolio }),
}));
