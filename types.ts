// User Status Enums
export enum VerificationStatus {
  Pending = 'pending',
  Verified = 'verified',
  Rejected = 'rejected',
  Unsubmitted = 'unsubmitted' // Default state for new users
}

export enum HouseStatus {
  OwnedNoLoan = '有房无贷',
  OwnedLoan = '有房有贷',
  NeedToBuy = '需购房',
  None = '无房'
}

// User Schema
export interface UserProfile {
  id: string;
  // Basic Info
  name: string;
  gender: 'male' | 'female';
  age: number;
  height: number; // cm
  weight: number; // kg
  birthday: string;
  hometown: string; // County/Town level
  phone: string; // Contact info for Agent
  avatarUrl: string;

  // Hard Stats (Verified by Agent)
  houseStatus: HouseStatus;
  carStatus: string;
  education: string;
  incomeAnnual: string;
  
  // Proof Images (Admin Only)
  proofHouse?: string;
  proofEducation?: string;
  proofIncome?: string;

  // Soft Stats (Values)
  smokingDrinking: string;
  livingWithParents: string;
  childPlan: string;
  bridewealthExpect: string;

  // System Status
  verificationStatus: VerificationStatus;
  agentNote?: string;
  tags?: string[];
  
  // Current User Specific
  isVip?: boolean;
  matchCount?: number; // Remaining match chances
  followers?: number;
  visitors?: number;
}

export interface Agent {
  id: string;
  name: string;
  phone: string;
  region: string;
  matchCount: number;
}

export interface WeddingService {
  id: string;
  category: 'photography' | 'hotel' | 'jewelry' | 'car';
  name: string;
  coverImage: string;
  priceRange: string;
  rating: number;
  tags: string[];
}

export interface Message {
  id: string;
  type: 'system' | 'agent' | 'like';
  title: string;
  content: string;
  time: string;
  read: boolean;
  avatar?: string; // For agent or like
  fromUserId?: string; // If type is like
}