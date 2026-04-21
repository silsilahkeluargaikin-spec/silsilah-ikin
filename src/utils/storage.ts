// localStorage utility functions with Firebase Firestore integration

import { db, auth } from '../config/firebase';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  query,
  where,
  onSnapshot,
} from 'firebase/firestore';

const STORAGE_KEYS = {
  USER_DATA: 'silsilahku_user',
  FAMILY_TREES: 'silsilahku_trees',
  MEMBERS: 'silsilahku_members',
  MARRIAGES: 'silsilahku_marriages',
  DRAFT_TREE: 'silsilahku_draft_tree',
};

// Helper function to remove undefined values and empty optional fields (Firebase doesn't support undefined)
const cleanForFirebase = (obj: any): any => {
  if (obj === null || obj === undefined) return obj;
  if (Array.isArray(obj)) {
    return obj.map(item => cleanForFirebase(item));
  }
  if (typeof obj === 'object') {
    const cleaned: any = {};
    // Optional fields that should be removed if empty
    const optionalFields = ['birthDate', 'deathDate', 'photoURL', 'whatsappNumber', 'notes', 'familyRole', 'deceasedAs', 'parentId'];
    
    for (const [key, value] of Object.entries(obj)) {
      // Remove undefined, null for all fields
      if (value === undefined || value === null) {
        continue;
      }
      // For optional fields, also remove empty strings
      if (optionalFields.includes(key) && value === '') {
        continue;
      }
      // Keep all other values
      cleaned[key] = cleanForFirebase(value);
    }
    return cleaned;
  }
  return obj;
};

export const storageUtils = {
  // Check if user is authenticated
  isAuthenticated: () => {
    return auth.currentUser !== null;
  },

  // Get current user ID
  getCurrentUserId: () => {
    return auth.currentUser?.uid || null;
  },

  // Firebase helper functions
  getUserDocRef: (userId?: string) => {
    const uid = userId || storageUtils.getCurrentUserId();
    if (!uid) return null;
    return doc(db, 'users', uid);
  },

  getTreeDocRef: (treeId: string, userId?: string) => {
    const uid = userId || storageUtils.getCurrentUserId();
    if (!uid) return null;
    return doc(db, 'users', uid, 'trees', treeId);
  },

  getMembersCollectionRef: (treeId: string, userId?: string) => {
    const uid = userId || storageUtils.getCurrentUserId();
    if (!uid) return null;
    return collection(db, 'users', uid, 'trees', treeId, 'members');
  },

  getMarriagesCollectionRef: (treeId: string, userId?: string) => {
    const uid = userId || storageUtils.getCurrentUserId();
    if (!uid) return null;
    return collection(db, 'users', uid, 'trees', treeId, 'marriages');
  },
  // User data
  saveUserData: (userData: any) => {
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
  },

  getUserData: () => {
    const data = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : null;
  },

  // Family trees
  saveFamilyTrees: async (trees: any[]) => {
    if (storageUtils.isAuthenticated()) {
      try {
        // Save to Firebase (cleaned for Firebase)
        const userRef = storageUtils.getUserDocRef();
        if (userRef) {
          const cleanedTrees = trees.map(tree => cleanForFirebase(tree));
          await setDoc(userRef, { trees: cleanedTrees }, { merge: true });
        }
      } catch (error) {
        console.error('Failed to save trees to Firebase:', error);
      }
    }
    // Always save to localStorage as cache
    localStorage.setItem(STORAGE_KEYS.FAMILY_TREES, JSON.stringify(trees));
  },

  getFamilyTrees: async () => {
    if (storageUtils.isAuthenticated()) {
      try {
        // Try to get from Firebase first
        const userRef = storageUtils.getUserDocRef();
        if (userRef) {
          const userDoc = await getDoc(userRef);
          if (userDoc.exists()) {
            const data = userDoc.data();
            if (data.trees) {
              // Save to localStorage as cache
              localStorage.setItem(STORAGE_KEYS.FAMILY_TREES, JSON.stringify(data.trees));
              return data.trees;
            }
          }
        }
      } catch (error) {
        console.warn('Failed to load from Firebase, using localStorage:', error);
      }
    }
    // Fallback to localStorage
    const data = localStorage.getItem(STORAGE_KEYS.FAMILY_TREES);
    return data ? JSON.parse(data) : [];
  },

  addFamilyTree: async (tree: any) => {
    const trees = await storageUtils.getFamilyTrees();
    trees.push(tree);
    await storageUtils.saveFamilyTrees(trees);
  },

  updateFamilyTree: async (treeId: string, updates: any) => {
    const trees = await storageUtils.getFamilyTrees();
    const index = trees.findIndex((t: any) => t.id === treeId);
    if (index !== -1) {
      trees[index] = { ...trees[index], ...updates };
      await storageUtils.saveFamilyTrees(trees);
    }
  },

  // Family members
  saveFamilyMembers: async (treeId: string, members: any[]) => {
    // Always save to localStorage as cache first
    const allMembers = storageUtils.getFamilyMembers();
    allMembers[treeId] = members;
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(allMembers));
    
    if (storageUtils.isAuthenticated()) {
      try {
        // Save to Firebase
        const membersRef = storageUtils.getMembersCollectionRef(treeId);
        if (membersRef) {
          // Delete existing members
          const existingDocs = await getDocs(membersRef);
          const deletePromises = existingDocs.docs.map(doc => deleteDoc(doc.ref));
          await Promise.all(deletePromises);
          
          // Add new members (cleaned for Firebase)
          const setPromises = members.map(member => {
            const cleanedMember = cleanForFirebase(member);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            console.log('Original member:', member);
            console.log('Cleaned member:', cleanedMember);
            return setDoc(doc(membersRef, member.id), cleanedMember);
          });
          await Promise.all(setPromises);
        }
      } catch (error) {
        console.error('Failed to save members to Firebase:', error);
        // Continue with localStorage save which is already done
      }
    }
  },

  getFamilyMembers: () => {
    const data = localStorage.getItem(STORAGE_KEYS.MEMBERS);
    return data ? JSON.parse(data) : {};
  },

  getTreeMembers: async (treeId: string) => {
    if (storageUtils.isAuthenticated()) {
      try {
        // Try to get from Firebase first
        const membersRef = storageUtils.getMembersCollectionRef(treeId);
        if (membersRef) {
          const querySnapshot = await getDocs(membersRef);
          const members = querySnapshot.docs.map(doc => doc.data());
          // Save to localStorage as cache
          const allMembers = storageUtils.getFamilyMembers();
          allMembers[treeId] = members;
          localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(allMembers));
          return members;
        }
      } catch (error) {
        console.warn('Failed to load members from Firebase, using localStorage:', error);
      }
    }
    // Fallback to localStorage
    const allMembers = storageUtils.getFamilyMembers();
    return allMembers[treeId] || [];
  },

  addFamilyMember: async (treeId: string, member: any) => {
    const members = await storageUtils.getTreeMembers(treeId);
    members.push(member);
    await storageUtils.saveFamilyMembers(treeId, members);
  },

  updateFamilyMember: async (treeId: string, memberId: string, updates: any) => {
    const members = await storageUtils.getTreeMembers(treeId);
    const index = members.findIndex((m: any) => m.id === memberId);
    if (index !== -1) {
      members[index] = { ...members[index], ...updates };
      await storageUtils.saveFamilyMembers(treeId, members);
    }
  },

  // Marriages
  saveMarriages: async (treeId: string, marriages: any[]) => {
    // Always save to localStorage as cache first
    const allMarriages = storageUtils.getMarriages();
    allMarriages[treeId] = marriages;
    localStorage.setItem(STORAGE_KEYS.MARRIAGES, JSON.stringify(allMarriages));
    
    if (storageUtils.isAuthenticated()) {
      try {
        // Save to Firebase
        const marriagesRef = storageUtils.getMarriagesCollectionRef(treeId);
        if (marriagesRef) {
          // Delete existing marriages
          const existingDocs = await getDocs(marriagesRef);
          const deletePromises = existingDocs.docs.map(doc => deleteDoc(doc.ref));
          await Promise.all(deletePromises);
          
          // Add new marriages (cleaned for Firebase)
          const setPromises = marriages.map(marriage => {
            const cleanedMarriage = cleanForFirebase(marriage);
            return setDoc(doc(marriagesRef, marriage.id), cleanedMarriage);
          });
          await Promise.all(setPromises);
        }
      } catch (error) {
        console.error('Failed to save marriages to Firebase:', error);
        // Continue with localStorage save which is already done
      }
    }
  },

  getMarriages: () => {
    const data = localStorage.getItem(STORAGE_KEYS.MARRIAGES);
    return data ? JSON.parse(data) : {};
  },

  getTreeMarriages: async (treeId: string) => {
    if (storageUtils.isAuthenticated()) {
      try {
        // Try to get from Firebase first
        const marriagesRef = storageUtils.getMarriagesCollectionRef(treeId);
        if (marriagesRef) {
          const querySnapshot = await getDocs(marriagesRef);
          const marriages = querySnapshot.docs.map(doc => doc.data());
          // Save to localStorage as cache
          const allMarriages = storageUtils.getMarriages();
          allMarriages[treeId] = marriages;
          localStorage.setItem(STORAGE_KEYS.MARRIAGES, JSON.stringify(allMarriages));
          return marriages;
        }
      } catch (error) {
        console.warn('Failed to load marriages from Firebase, using localStorage:', error);
      }
    }
    // Fallback to localStorage
    const allMarriages = storageUtils.getMarriages();
    return allMarriages[treeId] || [];
  },

  addMarriage: async (treeId: string, marriage: any) => {
    const marriages = await storageUtils.getTreeMarriages(treeId);
    marriages.push(marriage);
    await storageUtils.saveMarriages(treeId, marriages);
  },

  updateMarriage: async (treeId: string, marriageId: string, updates: any) => {
    const marriages = await storageUtils.getTreeMarriages(treeId);
    const index = marriages.findIndex((m: any) => m.id === marriageId);
    if (index !== -1) {
      marriages[index] = { ...marriages[index], ...updates };
      await storageUtils.saveMarriages(treeId, marriages);
    }
  },

  deleteMarriage: async (treeId: string, marriageId: string) => {
    const marriages = await storageUtils.getTreeMarriages(treeId);
    const filtered = marriages.filter((m: any) => m.id !== marriageId);
    await storageUtils.saveMarriages(treeId, filtered);
  },

  // Draft tree (temporary storage)
  saveDraftTree: (tree: any) => {
    localStorage.setItem(STORAGE_KEYS.DRAFT_TREE, JSON.stringify(tree));
  },

  getDraftTree: () => {
    const data = localStorage.getItem(STORAGE_KEYS.DRAFT_TREE);
    return data ? JSON.parse(data) : null;
  },

  clearDraftTree: () => {
    localStorage.removeItem(STORAGE_KEYS.DRAFT_TREE);
  },

  // Clear all data
  clearAllData: () => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },
};

// Photo storage utilities
export const photoUtils = {
  savePhotoToLocalStorage: (memberId: string, base64: string) => {
    localStorage.setItem(`photo_${memberId}`, base64);
  },

  getPhotoFromLocalStorage: (memberId: string) => {
    return localStorage.getItem(`photo_${memberId}`);
  },

  removePhotoFromLocalStorage: (memberId: string) => {
    localStorage.removeItem(`photo_${memberId}`);
  },

  // Convert file to base64
  fileToBase64: (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  },

  // Convert base64 to blob
  base64ToBlob: (base64: string, mimeType = 'image/jpeg'): Blob => {
    const byteCharacters = atob(base64.split(',')[1]);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  },
};
