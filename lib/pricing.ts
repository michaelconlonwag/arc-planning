// One place for Arc Planning's prices. The website (and later the app) reads from here.

export const PRICING = {
  planMonthly: 300,        // Arc Plan
  managementMonthly: 200,  // added for investment management
  // Fee comparison on the homepage
  compare: {
    householdAssets: 2_000_000,
    typicalAdvisorRate: 0.009, // 0.90%, median for $2M (Kitces Research)
  },
} as const;

export const planPlusManagedMonthly = PRICING.planMonthly + PRICING.managementMonthly;

export const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
