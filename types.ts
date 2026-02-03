
export type ViewType = 'home' | 'circles' | 'credit' | 'profile' | 'detail' | 'create' | 'bridge';

export interface Participant {
  name: string;
  month: number;
  status: 'paid' | 'processing' | 'waiting';
}

export interface Circle {
  id: number;
  name: string;
  contribution: number;
  totalPot: number;
  members: number;
  progress: number;
  nextPay: string;
  status: string;
  type: 'Private' | 'Public';
  myMonth: number;
  currentMonth: number;
  participants: Participant[];
}

export interface CreditScoreHistory {
  month: string;
  score: number;
}

export interface AppState {
  user: {
    name: string;
    totalSaved: number;
    creditScore: number;
    notificationCount: number;
    joinDate: string;
  };
  circles: Circle[];
  publicCircles: {
    id: number;
    name: string;
    contribution: number;
    members: number;
    spotsLeft: number;
  }[];
  creditHistory: CreditScoreHistory[];
}
