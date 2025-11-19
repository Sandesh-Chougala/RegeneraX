import { create } from 'zustand';

interface DataPanel {
  id: string;
  title: string;
  isOpen: boolean;
  isCollapsed: boolean;
}

interface DashboardState {
  sidebarOpen: boolean;
  activeView: string;
  dataPanels: DataPanel[];
  toggleSidebar: () => void;
  setActiveView: (view: string) => void;
  togglePanel: (panelId: string) => void;
  collapsePanel: (panelId: string) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  sidebarOpen: true,
  activeView: 'dashboard',
  dataPanels: [
    { id: 'climate', title: 'Climate Data', isOpen: true, isCollapsed: false },
    { id: 'economic', title: 'Economic Data', isOpen: true, isCollapsed: false },
    { id: 'ecological', title: 'Ecological Data', isOpen: true, isCollapsed: false },
  ],
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setActiveView: (view: string) => set({ activeView: view }),
  togglePanel: (panelId: string) =>
    set((state) => ({
      dataPanels: state.dataPanels.map((panel) =>
        panel.id === panelId ? { ...panel, isOpen: !panel.isOpen } : panel
      ),
    })),
  collapsePanel: (panelId: string) =>
    set((state) => ({
      dataPanels: state.dataPanels.map((panel) =>
        panel.id === panelId ? { ...panel, isCollapsed: !panel.isCollapsed } : panel
      ),
    })),
}));

