// One place for Arc Planning's prices. The website (and later the app) reads from here.

export const PRICING = {
  monthly: 400,          // One price: planning plus investment management
  complexMonthly: 600,   // Business owners and complex situations (decided in the intro call)
  // Fee comparison on the homepage
  compare: {
    householdAssets: 2_000_000,
    typicalAdvisorRate: 0.009, // 0.90%, median for $2M (Kitces Research)
  },
} as const;

export const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
