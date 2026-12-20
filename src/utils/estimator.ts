import type { ServiceKey } from '../data/business';

export type EstimatorServiceId =
  | 'building-construction'
  | 'basement-waterproofing'
  | 'bathroom-remodelling'
  | 'renovation-repair';

export type FinishTier = 'standard' | 'premium';

export interface EstimatorServiceConfig {
  id: EstimatorServiceId;
  label: string;
  inquiryService: ServiceKey;
  unitLabel: string;
  defaultSqFt: number;
  minSqFt: number;
  maxSqFt: number;
  stepSqFt: number;
  rates: Record<FinishTier, { min: number; max: number; note: string }>;
  includes: string;
}

export interface CostEstimateResult {
  service: EstimatorServiceConfig;
  tier: FinishTier;
  sqFt: number;
  isValid: boolean;
  rateMin: number;
  rateMax: number;
  totalMin: number;
  totalMax: number;
}

export const ESTIMATOR_SERVICES: EstimatorServiceConfig[] = [
  {
    id: 'building-construction',
    label: 'Building Construction',
    inquiryService: 'Building Construction',
    unitLabel: 'Built-up Area (sq ft)',
    defaultSqFt: 1200,
    minSqFt: 300,
    maxSqFt: 6000,
    stepSqFt: 50,
    rates: {
      standard: {
        min: 1450,
        max: 1750,
        note: 'RCC structure, brickwork, plaster, standard flooring & fittings',
      },
      premium: {
        min: 1850,
        max: 2300,
        note: 'Upgraded tiles, modular fixtures, weatherproof facade & premium finish',
      },
    },
    includes: 'Labour, standard structural materials, plastering & supervision',
  },
  {
    id: 'basement-waterproofing',
    label: 'Basement Waterproofing',
    inquiryService: 'Basement Waterproofing',
    unitLabel: 'Surface Area (sq ft)',
    defaultSqFt: 600,
    minSqFt: 100,
    maxSqFt: 4000,
    stepSqFt: 25,
    rates: {
      standard: {
        min: 65,
        max: 105,
        note: 'Surface prep, crack sealing & dual-coat elastomeric waterproofing',
      },
      premium: {
        min: 115,
        max: 165,
        note: 'Crystalline treatment, heavy membrane & joint injection sealing',
      },
    },
    includes: 'Inspection, moisture sealing, protective coating & curing',
  },
  {
    id: 'bathroom-remodelling',
    label: 'Bathroom Remodelling',
    inquiryService: 'Bathroom Remodelling',
    unitLabel: 'Floor Area (sq ft)',
    defaultSqFt: 80,
    minSqFt: 30,
    maxSqFt: 400,
    stepSqFt: 10,
    rates: {
      standard: {
        min: 1350,
        max: 1850,
        note: 'Sub-tile waterproofing, plumbing rework, wall/floor tiling & fittings',
      },
      premium: {
        min: 2000,
        max: 2800,
        note: 'Large-format stone tiles, glass shower partition & branded sanitaryware',
      },
    },
    includes: 'Tile removal, waterproofing, concealed plumbing & fixture installation',
  },
  {
    id: 'renovation-repair',
    label: 'Renovation & Repair',
    inquiryService: 'Other',
    unitLabel: 'Work Area (sq ft)',
    defaultSqFt: 500,
    minSqFt: 100,
    maxSqFt: 4000,
    stepSqFt: 25,
    rates: {
      standard: {
        min: 280,
        max: 480,
        note: 'Plaster repair, damp treatment, repainting & minor civil changes',
      },
      premium: {
        min: 550,
        max: 850,
        note: 'Full interior remodel, structural strengthening & upgraded finishes',
      },
    },
    includes: 'Patching, plastering, structural checks & surface finishing',
  },
];

export function getEstimatorService(id: EstimatorServiceId): EstimatorServiceConfig {
  return ESTIMATOR_SERVICES.find((item) => item.id === id) ?? ESTIMATOR_SERVICES[0];
}

export function sanitizeSqFt(raw: string | number): number {
  const num = typeof raw === 'number' ? raw : Number(String(raw).replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(num) || num <= 0) return 0;
  return Math.round(num);
}

export function calculateEstimate(
  serviceId: EstimatorServiceId,
  rawSqFt: number,
  tier: FinishTier = 'standard'
): CostEstimateResult {
  const service = getEstimatorService(serviceId);
  const sqFt = sanitizeSqFt(rawSqFt);
  const rate = service.rates[tier];
  const isValid = sqFt >= 10 && sqFt <= 50000;

  return {
    service,
    tier,
    sqFt,
    isValid,
    rateMin: rate.min,
    rateMax: rate.max,
    totalMin: isValid ? Math.round((sqFt * rate.min) / 100) * 100 : 0,
    totalMax: isValid ? Math.round((sqFt * rate.max) / 100) * 100 : 0,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatINRCompact(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2).replace(/\.00$/, '')} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2).replace(/\.?0+$/, '')} L`;
  }
  return formatINR(amount);
}

export function buildEstimateInquiryText(result: CostEstimateResult): string {
  const tierLabel = result.tier === 'premium' ? 'Premium' : 'Standard';
  if (!result.isValid) {
    return `Interested in ${result.service.label} (${tierLabel} finish). Please share a site inspection and formal quote.`;
  }
  return `Estimate request: ${result.service.label} (${tierLabel} finish) for approx. ${result.sqFt.toLocaleString('en-IN')} sq ft. Online budget range: ${formatINR(result.totalMin)} – ${formatINR(result.totalMax)}. Please contact me for a formal quote.`;
}

export function buildEstimateWhatsAppMessage(result: CostEstimateResult): string {
  const tierLabel = result.tier === 'premium' ? 'Premium' : 'Standard';
  if (!result.isValid) {
    return 'Hello SD Construction & Infra Developers, I would like to request a quote for my construction project in Darbhanga.';
  }
  return `Hello SD Construction & Infra Developers, I used your Cost Estimator for ${result.service.label} (${tierLabel}, ~${result.sqFt.toLocaleString('en-IN')} sq ft). Estimated range: ${formatINR(result.totalMin)} – ${formatINR(result.totalMax)}. Can we schedule a site visit for a formal quote?`;
}
