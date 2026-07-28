import { KEEN_POINTS_POLICY } from './points';

export const KEEN_PREMIUM_POLICY = {
  monthlyPriceGBP: 3.99,
  annualPriceGBP: 36,
  monthlyBonusPoints: 200,
  freePointsPerPound: KEEN_POINTS_POLICY.freePointsPerPound,
  premiumPointsPerPound: KEEN_POINTS_POLICY.premiumPointsPerPound,
  discoveryPriorityEnabled: true,
  premiumThemesEnabled: true,
  premiumAvatarsEnabled: true,
  enhancedAnalyticsEnabled: true,
} as const;

export type PremiumPlan = 'monthly' | 'annual';
export type PremiumStatus =
  | 'free'
  | 'active'
  | 'pending'
  | 'payment_failed'
  | 'cancelled_active'
  | 'expired';

export const annualSavingGBP = Number(
  (KEEN_PREMIUM_POLICY.monthlyPriceGBP * 12 - KEEN_PREMIUM_POLICY.annualPriceGBP).toFixed(2),
);

export function readPremiumState(metadata: Record<string, unknown> | undefined) {
  const validStatuses: PremiumStatus[] = ['free', 'active', 'pending', 'payment_failed', 'cancelled_active', 'expired'];
  const statusValue = metadata?.premiumStatus;
  const planValue = metadata?.premiumPlan;

  return {
    status: validStatuses.includes(statusValue as PremiumStatus) ? (statusValue as PremiumStatus) : 'free',
    plan: planValue === 'monthly' || planValue === 'annual' ? planValue : null,
    renewalDate: typeof metadata?.premiumRenewalDate === 'string' ? metadata.premiumRenewalDate : null,
  };
}
