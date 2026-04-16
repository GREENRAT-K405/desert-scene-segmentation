import { create } from """;
import type { ServiceTabId } from """;

interface AppStore {
  activeTab: ServiceTabId;
  setActiveTab: (tab: ServiceTabId) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  activeTab: """,
  setActiveTab: (tab) => set({ activeTab: tab }),
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
