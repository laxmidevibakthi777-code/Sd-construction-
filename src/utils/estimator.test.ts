import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEstimateInquiryText,
  buildEstimateWhatsAppMessage,
  calculateEstimate,
  formatINR,
  formatINRCompact,
  sanitizeSqFt,
} from './estimator';

test('sanitizeSqFt parses clean positive integers and rejects invalid input', () => {
  assert.equal(sanitizeSqFt('1,200'), 1200);
  assert.equal(sanitizeSqFt('850.6'), 851);
  assert.equal(sanitizeSqFt(''), 0);
  assert.equal(sanitizeSqFt(-100), 0);
  assert.equal(sanitizeSqFt('abc'), 0);
});

test('calculateEstimate returns accurate ranges across services and tiers', () => {
  const buildingStd = calculateEstimate('building-construction', 1000, 'standard');
  assert.equal(buildingStd.isValid, true);
  assert.equal(buildingStd.totalMin, 1450000);
  assert.equal(buildingStd.totalMax, 1750000);

  const buildingPrem = calculateEstimate('building-construction', 1000, 'premium');
  assert.ok(buildingPrem.totalMin > buildingStd.totalMin);
  assert.ok(buildingPrem.totalMax > buildingStd.totalMax);

  const waterproofing = calculateEstimate('basement-waterproofing', 800, 'standard');
  assert.equal(waterproofing.isValid, true);
  assert.equal(waterproofing.totalMin, 52000);
  assert.equal(waterproofing.totalMax, 84000);
  assert.equal(waterproofing.service.inquiryService, 'Basement Waterproofing');

  const invalid = calculateEstimate('bathroom-remodelling', 0, 'standard');
  assert.equal(invalid.isValid, false);
  assert.equal(invalid.totalMin, 0);
  assert.equal(invalid.totalMax, 0);
});

test('formatINR and formatINRCompact format Indian currency cleanly', () => {
  assert.equal(formatINR(1450000), '₹14,50,000');
  assert.equal(formatINR(52000), '₹52,000');
  assert.equal(formatINRCompact(1450000), '₹14.5 L');
  assert.equal(formatINRCompact(2000000), '₹20 L');
  assert.equal(formatINRCompact(12500000), '₹1.25 Cr');
});

test('estimate message builders include service, sq ft, and formatted range', () => {
  const result = calculateEstimate('basement-waterproofing', 800, 'standard');
  const inquiryText = buildEstimateInquiryText(result);
  assert.ok(inquiryText.includes('Basement Waterproofing'));
  assert.ok(inquiryText.includes('800 sq ft'));
  assert.ok(inquiryText.includes('₹52,000'));
  assert.ok(inquiryText.includes('₹84,000'));

  const waText = buildEstimateWhatsAppMessage(result);
  assert.ok(waText.includes('SD Construction & Infra Developers'));
  assert.ok(waText.includes('Basement Waterproofing'));
  assert.ok(waText.includes('800 sq ft'));
});
