
import { AppState } from './types';

export const THEME = {
  bg: "bg-[#0a0a0a]",
  card: "bg-white/5 backdrop-blur-xl border border-white/10",
  cardHover: "hover:bg-white/10 transition-all duration-300",
  textMain: "text-white",
  textMuted: "text-neutral-400",
  accent: "text-[#D4F458]",
  accentBg: "bg-[#D4F458]",
  accentText: "text-black",
  glassInput: "bg-white/5 border border-white/10 text-white placeholder:text-neutral-600 focus:border-[#D4F458] focus:ring-1 focus:ring-[#D4F458] outline-none transition-all",
};

export const MOCK_DATA: AppState = {
  user: {
    name: "Marcus",
    totalSaved: 3400,
    creditScore: 720,
    notificationCount: 2,
    joinDate: "Member since 2023"
  },
  circles: [
    {
      id: 1,
      name: "Family Holiday '25",
      contribution: 200,
      totalPot: 2400,
      members: 12,
      progress: 35,
      nextPay: "Aug 24",
      status: "Active",
      type: "Private",
      myMonth: 8,
      currentMonth: 3,
      participants: [
        { name: "Sarah Jenkins", month: 1, status: "paid" },
        { name: "David Bo", month: 2, status: "paid" },
        { name: "Jessica T (Current)", month: 3, status: "processing" },
        { name: "Uncle Ray", month: 4, status: "waiting" },
        { name: "Aunty Flo", month: 5, status: "waiting" },
        { name: "Cousin Pete", month: 6, status: "waiting" },
        { name: "Leo Smith", month: 7, status: "waiting" },
        { name: "Marcus (You)", month: 8, status: "waiting" },
      ]
    },
    {
      id: 2,
      name: "New Macbook Pro",
      contribution: 150,
      totalPot: 1500,
      members: 10,
      progress: 10,
      nextPay: "Oct 24",
      status: "Active",
      type: "Private",
      myMonth: 1,
      currentMonth: 1,
      participants: [] 
    }
  ],
  publicCircles: [
    { id: 101, name: "London Savers Club", contribution: 50, members: 50, spotsLeft: 4 },
    { id: 102, name: "Tech Bros Travel", contribution: 500, members: 20, spotsLeft: 2 },
  ],
  creditHistory: [
    { month: 'May', score: 680 },
    { month: 'Jun', score: 695 },
    { month: 'Jul', score: 710 },
    { month: 'Aug', score: 720 },
  ]
};
