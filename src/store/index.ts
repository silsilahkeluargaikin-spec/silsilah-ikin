import { create } from 'zustand';
import { User, FamilyTree, FamilyMember, Marriage } from '../types';

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isLoading: false,
  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ isLoading: loading }),
  logout: () => set({ user: null }),
}));

interface FamilyTreeStore {
  currentTree: FamilyTree | null;
  trees: FamilyTree[];
  members: FamilyMember[];
  marriages: Marriage[];
  setCurrentTree: (tree: FamilyTree | null) => void;
  setTrees: (trees: FamilyTree[]) => void;
  setMembers: (members: FamilyMember[]) => void;
  setMarriages: (marriages: Marriage[]) => void;
  updateCurrentTree: (updates: Partial<FamilyTree>) => void;
  updateTree: (treeId: string, updates: Partial<FamilyTree>) => void;
  addMember: (member: FamilyMember) => void;
  updateMember: (member: FamilyMember) => void;
  deleteMember: (memberId: string) => void;
  addMarriage: (marriage: Marriage) => void;
  updateMarriage: (marriage: Marriage) => void;
  deleteMarriage: (marriageId: string) => void;
}

export const useFamilyTreeStore = create<FamilyTreeStore>((set) => ({
  currentTree: null,
  trees: [],
  members: [],
  marriages: [],
  
  setCurrentTree: (tree) => set({ currentTree: tree }),
  setTrees: (trees) => set({ trees }),
  setMembers: (members) => set({ members }),
  setMarriages: (marriages) => set({ marriages }),
  
  updateCurrentTree: (updates) =>
    set((state) => ({
      currentTree: state.currentTree ? { ...state.currentTree, ...updates } : null,
    })),
  
  updateTree: (treeId, updates) =>
    set((state) => ({
      trees: state.trees.map((t) => (t.id === treeId ? { ...t, ...updates } : t)),
    })),
  
  addMember: (member) =>
    set((state) => ({
      members: [...state.members, member],
    })),
  
  updateMember: (member) =>
    set((state) => ({
      members: state.members.map((m) => (m.id === member.id ? member : m)),
    })),
  
  deleteMember: (memberId) =>
    set((state) => ({
      members: state.members.filter((m) => m.id !== memberId),
    })),
  
  addMarriage: (marriage) =>
    set((state) => ({
      marriages: [...state.marriages, marriage],
    })),
  
  updateMarriage: (marriage) =>
    set((state) => ({
      marriages: state.marriages.map((m) => (m.id === marriage.id ? marriage : m)),
    })),
  
  deleteMarriage: (marriageId) =>
    set((state) => ({
      marriages: state.marriages.filter((m) => m.id !== marriageId),
    })),
}));

interface UIStore {
  sidebarOpen: boolean;
  modalOpen: boolean;
  modalType: string | null;
  selectedMemberId: string | null;
  setSidebarOpen: (open: boolean) => void;
  setModalOpen: (open: boolean, type?: string | null) => void;
  setSelectedMemberId: (id: string | null) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  modalOpen: false,
  modalType: null,
  selectedMemberId: null,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setModalOpen: (open, type) => set({ modalOpen: open, modalType: type || null }),
  setSelectedMemberId: (id) => set({ selectedMemberId: id }),
}));
