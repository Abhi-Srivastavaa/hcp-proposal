import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateProposalTotals,
  formatINR,
  formatINRRange,
  getBaselineInvestmentRange,
  validateKickoffForm,
} from './pricing';

test('baseline range reflects updated 45,000 video production fee', () => {
  const range = getBaselineInvestmentRange();
  assert.equal(range.videoProductionFee, 45000);
  assert.equal(range.adManagementFee, 35000);
  assert.equal(range.agencyFees, 80000);
  assert.equal(range.costPerVideo, 2250);
  assert.equal(range.adBudgetMin, 44000);
  assert.equal(range.adBudgetMax, 57000);
  assert.equal(range.totalMin, 124000);
  assert.equal(range.totalMax, 137000);
});

test('calculateProposalTotals computes mid-range scenario accurately', () => {
  const result = calculateProposalTotals({
    leadGenMonthly: 40000,
    awarenessDaily: 350,
  });
  assert.equal(result.awarenessMonthly, 10500);
  assert.equal(result.totalAdBudget, 50500);
  assert.equal(result.totalAgencyFees, 80000);
  assert.equal(result.totalMonthlyInvestment, 130500);
  assert.equal(result.costPerVideo, 2250);
  assert.equal(result.estimatedLeadsMin, 267);
  assert.equal(result.estimatedLeadsMax, 533);
});

test('INR currency formatting uses Indian grouping', () => {
  assert.equal(formatINR(45000), '₹45,000');
  assert.equal(formatINR(124000), '₹1,24,000');
  assert.equal(formatINRRange(124000, 137000), '₹1,24,000–1,37,000');
});

test('validateKickoffForm catches missing/invalid fields and accepts valid input', () => {
  const invalid = validateKickoffForm({
    productCategory: '',
    contactName: '',
    contactEmail: 'not-an-email',
    contactPhone: '1234',
    reviewerName: '',
    databaseReady: 'yes',
    notes: '',
  });
  assert.ok(invalid.productCategory);
  assert.ok(invalid.contactName);
  assert.ok(invalid.contactEmail);
  assert.ok(invalid.contactPhone);

  const valid = validateKickoffForm({
    productCategory: 'Fixed-dose ARB + CCB',
    contactName: 'Dr. Ananya Rao',
    contactEmail: 'ananya.rao@pharma.in',
    contactPhone: '+91 98201 44510',
    reviewerName: 'Medical Affairs Team',
    databaseReady: 'yes',
    notes: 'Q1 launch priority',
  });
  assert.deepEqual(valid, {});
});
