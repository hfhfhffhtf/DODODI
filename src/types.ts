export type ShirtStatus = 'AUTHENTICATED' | 'MATCH WORN' | 'RARE' | 'DEADSTOCK' | 'INVINCIBLES' | 'RARE FINDS';

export interface FootballShirt {
  id: string;
  name: string;
  club: string;
  year: string;
  price: number;
  image: string;
  status: ShirtStatus[];
  era: '1970s' | '1980s' | '1990s' | '2000s' | '2010s';
  category: 'Premier League' | 'Serie A' | 'La Liga' | 'International';
  condition: 'Mint' | 'Excellent' | 'Good';
  descriptionEN: string;
  descriptionTH: string;
  manufacturer: string;
  historyEN: string;
  historyTH: string;
  rating: string; // e.g. "9.8/10"
  has3D: boolean;
  hotspots?: { x: number; y: number; titleEN: string; titleTH: string; descEN: string; descTH: string }[];
}

export interface CartItem {
  shirt: FootballShirt;
  quantity: number;
  size: 'S' | 'M' | 'L' | 'XL';
}

export interface FilterState {
  categories: string[];
  eras: string[];
  condition: 'Mint' | 'Excellent' | 'Good' | 'All';
  maxPrice: number;
  search: string;
}

export interface RestorationRequest {
  id: string;
  name: string;
  email: string;
  shirtName: string;
  serviceType: 'Cleaning' | 'Stitch Repair' | 'Sponsor Restoration' | 'Complete Restoration';
  additionalDetails: string;
  status: 'Pending' | 'Approved' | 'Completed';
}

export interface SourcingRequest {
  id: string;
  name: string;
  email: string;
  shirtDetails: string;
  maxBudget: number;
}
