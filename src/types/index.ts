// User types
export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Family member types
export interface FamilyMember {
  id: string;
  userId: string;
  treeId: string;
  name: string;
  birthDate?: string;
  deathDate?: string;
  gender: 'male' | 'female';
  photoURL?: string;
  whatsappNumber?: string;
  notes?: string;
  isDeceased?: boolean; // Tandai sebagai almarhum/almarhumah
  deceasedAs?: 'almarhum' | 'almarhumah'; // Jenis almarhum (male/female)
  familyRole?: 'menantu'; // Status menantu
  parentId?: string; // Reference to parent member
  spouseIds?: string[]; // Array of spouse IDs (for multiple marriages)
  order?: number; // Birth order among siblings under the same parent
  generation: number; // 0 = founder, 1 = children, etc.
  createdAt: Date;
  updatedAt: Date;
}

// Marriage/Relationship types
export interface Marriage {
  id: string;
  treeId: string;
  spouse1Id: string;
  spouse2Id: string;
  marriageDate?: string;
  divorceDate?: string; // If applicable
  divorceType?: 'cerai-hidup' | 'cerai-mati'; // cerai hidup (divorce), cerai mati (death)
  children: string[]; // Array of children IDs from this marriage
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Family tree root
export interface FamilyTree {
  id: string;
  userId: string;
  name: string; // Family name
  description?: string;
  founderId: string; // The ancestor/founder ID
  memberCount: number;
  photoURL?: string;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Statistics
export interface FamilyStats {
  totalMembers: number;
  totalGenerations: number;
  maleCount: number;
  femaleCount: number;
  marriageCount: number;
}
