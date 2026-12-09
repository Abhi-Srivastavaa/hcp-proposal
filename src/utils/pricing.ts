export interface BudgetScenarioInput {
  leadGenMonthly: number; // INR 35,000 - 45,000
  awarenessDaily: number; // INR 300 - 400
  videoCount?: number; // default 20
  videoProductionFee?: number; // updated to 45,000
  adManagementFee?: number; // 35,000
  cplMin?: number; // 75
  cplMax?: number; // 150
}

export interface BudgetScenarioResult {
  leadGenMonthly: number;
  awarenessMonthly: number;
  totalAdBudget: number;
  videoProductionFee: number;
  adManagementFee: number;
  totalAgencyFees: number;
  totalMonthlyInvestment: number;
  costPerVideo: number;
  estimatedLeadsMin: number;
  estimatedLeadsMax: number;
}

export interface KickoffFormInput {
  productCategory: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  reviewerName: string;
  databaseReady: 'yes' | 'build_together';
  notes: string;
}

export interface KickoffFormErrors {
  productCategory?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
}

export const DEFAULT_PRICING = {
  leadGenMin: 35000,
  leadGenMax: 45000,
  awarenessDailyMin: 300,
  awarenessDailyMax: 400,
  awarenessDays: 30,
  videoProductionFee: 45000,
  adManagementFee: 35000,
  videoCount: 20,
  cplMin: 75,
  cplMax: 150,
} as const;

export function formatINR(amount: number): string {
  const rounded = Math.round(amount);
  return `₹${rounded.toLocaleString('en-IN')}`;
}

export function formatINRRange(minAmount: number, maxAmount: number): string {
  const minFormatted = Math.round(minAmount).toLocaleString('en-IN');
  const maxFormatted = Math.round(maxAmount).toLocaleString('en-IN');
  return `₹${minFormatted}–${maxFormatted}`;
}

export function calculateProposalTotals(input: BudgetScenarioInput): BudgetScenarioResult {
  const leadGenMonthly = Math.max(
    DEFAULT_PRICING.leadGenMin,
    Math.min(DEFAULT_PRICING.leadGenMax, Math.round(input.leadGenMonthly)),
  );
  const awarenessDaily = Math.max(
    DEFAULT_PRICING.awarenessDailyMin,
    Math.min(DEFAULT_PRICING.awarenessDailyMax, Math.round(input.awarenessDaily)),
  );
  const awarenessMonthly = awarenessDaily * DEFAULT_PRICING.awarenessDays;
  const totalAdBudget = leadGenMonthly + awarenessMonthly;

  const videoCount = input.videoCount ?? DEFAULT_PRICING.videoCount;
  const videoProductionFee = input.videoProductionFee ?? DEFAULT_PRICING.videoProductionFee;
  const adManagementFee = input.adManagementFee ?? DEFAULT_PRICING.adManagementFee;
  const totalAgencyFees = videoProductionFee + adManagementFee;
  const totalMonthlyInvestment = totalAdBudget + totalAgencyFees;
  const costPerVideo = videoCount > 0 ? Math.round(videoProductionFee / videoCount) : 0;

  const cplMin = input.cplMin ?? DEFAULT_PRICING.cplMin;
  const cplMax = input.cplMax ?? DEFAULT_PRICING.cplMax;
  const estimatedLeadsMin = Math.round(leadGenMonthly / cplMax);
  const estimatedLeadsMax = Math.round(leadGenMonthly / cplMin);

  return {
    leadGenMonthly,
    awarenessMonthly,
    totalAdBudget,
    videoProductionFee,
    adManagementFee,
    totalAgencyFees,
    totalMonthlyInvestment,
    costPerVideo,
    estimatedLeadsMin,
    estimatedLeadsMax,
  };
}

export function getBaselineInvestmentRange() {
  const minScenario = calculateProposalTotals({
    leadGenMonthly: DEFAULT_PRICING.leadGenMin,
    awarenessDaily: DEFAULT_PRICING.awarenessDailyMin,
  });
  const maxScenario = calculateProposalTotals({
    leadGenMonthly: DEFAULT_PRICING.leadGenMax,
    awarenessDaily: DEFAULT_PRICING.awarenessDailyMax,
  });

  return {
    adBudgetMin: minScenario.totalAdBudget,
    adBudgetMax: maxScenario.totalAdBudget,
    agencyFees: minScenario.totalAgencyFees,
    videoProductionFee: DEFAULT_PRICING.videoProductionFee,
    adManagementFee: DEFAULT_PRICING.adManagementFee,
    costPerVideo: minScenario.costPerVideo,
    totalMin: minScenario.totalMonthlyInvestment,
    totalMax: maxScenario.totalMonthlyInvestment,
  };
}

export function validateKickoffForm(data: KickoffFormInput): KickoffFormErrors {
  const errors: KickoffFormErrors = {};

  if (!data.productCategory.trim()) {
    errors.productCategory = 'Please enter the product or therapy category.';
  }
  if (!data.contactName.trim()) {
    errors.contactName = 'Please enter your name.';
  }
  const emailTrimmed = data.contactEmail.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.contactEmail = 'Please enter a valid work email address.';
  }
  const digits = data.contactPhone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.contactPhone = 'Please enter a valid 10-digit phone number.';
  }

  return errors;
}
