
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  ARCHITECT = 'ARCHITECT'
}

export enum ProjectStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  role: UserRole;
  text: string;
  timestamp: string;
}

export interface ProjectRequirements {
  landArea: string;
  floors: string;
  rooms: string;
  specialRooms: string;
  budget: string;
  notes: string;
}

export interface Project {
  postId: string;
  clientName: string;
  buildingDescription: string;
  imageUrl: string;
  status: ProjectStatus;
  style: string;
  title: string;
  price: number;
  agreedPrice?: number;
  adminFee?: number;
  architectName?: string;
  createdAt: string;
  requirements?: ProjectRequirements;
  messages?: ChatMessage[];
  finalDesignUrl?: string;
  isApproved?: boolean;
  isPaid?: boolean;
  rating?: number;
  review?: string;
}
