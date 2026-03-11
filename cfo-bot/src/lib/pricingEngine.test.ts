import { describe, it, expect } from 'vitest';
import {
    calculateComputeCost,
    calculateStorageCost,
    calculateBandwidthCost,
    calculateDatabaseCost
} from './pricingEngine';

describe('CFO Bot Pricing Engine Verification', () => {

    describe('1. Compute Cost Verification', () => {
        it('Single Gen Purpose', () => {
            const cost = calculateComputeCost(1, 'GENERAL_PURPOSE');
            expect(parseFloat(cost.toFixed(2))).toBe(73.00);
        });
        it('Multiple Compute Opt', () => {
            const cost = calculateComputeCost(3, 'COMPUTE_OPTIMIZED');
            expect(parseFloat(cost.toFixed(2))).toBe(438.00);
        });
        it('Zero Instances', () => {
            const cost = calculateComputeCost(0, 'MEMORY_OPTIMIZED');
            expect(parseFloat(cost.toFixed(2))).toBe(0.00);
        });
    });

    describe('2. Storage Cost Verification', () => {
        it('High Standard', () => {
            const cost = calculateStorageCost(1000, 'STANDARD');
            expect(parseFloat(cost.toFixed(2))).toBe(23.00);
        });
        it('Mid Infrequent', () => {
            const cost = calculateStorageCost(500, 'INFREQUENT');
            // 500 * 0.0125 = 6.25
            expect(parseFloat(cost.toFixed(3))).toBe(6.25);
        });
        it('Deep Archive', () => {
            const cost = calculateStorageCost(50000, 'ARCHIVE');
            expect(parseFloat(cost.toFixed(2))).toBe(200.00);
        });
        it('Zero Storage', () => {
            const cost = calculateStorageCost(0, 'STANDARD');
            expect(parseFloat(cost.toFixed(2))).toBe(0.00);
        });
    });

    describe('3. Bandwidth Verification', () => {
        it('Zero Bandwidth', () => {
            expect(parseFloat(calculateBandwidthCost(0).toFixed(2))).toBe(0.00);
        });
        it('Within Free Tier', () => {
            expect(parseFloat(calculateBandwidthCost(85).toFixed(2))).toBe(0.00);
        });
        it('Exact Free Limit', () => {
            expect(parseFloat(calculateBandwidthCost(100).toFixed(2))).toBe(0.00);
        });
        it('Tier 2 Edge', () => {
            expect(parseFloat(calculateBandwidthCost(101).toFixed(2))).toBe(0.09);
        });
        it('Mid Tier 2', () => {
            expect(parseFloat(calculateBandwidthCost(5000).toFixed(2))).toBe(441.00);
        });
        it('Exact Tier 2 Limit', () => {
            expect(parseFloat(calculateBandwidthCost(10000).toFixed(2))).toBe(891.00);
        });
        it('Tier 3 Edge', () => {
            expect(parseFloat(calculateBandwidthCost(10001).toFixed(2))).toBe(891.05);
        });
        it('Large Tier 3', () => {
            expect(parseFloat(calculateBandwidthCost(50000).toFixed(2))).toBe(2891.00);
        });
    });

    describe('4. Database Cost Verification', () => {
        it('Serverless DB', () => {
            const cost = calculateDatabaseCost(50, 'SERVERLESS');
            expect(parseFloat(cost.toFixed(2))).toBe(92.60);
        });
        it('Provisioned DB', () => {
            const cost = calculateDatabaseCost(500, 'PROVISIONED');
            expect(parseFloat(cost.toFixed(2))).toBe(232.50);
        });
        it('Large NoSQL', () => {
            const cost = calculateDatabaseCost(2000, 'NOSQL');
            expect(parseFloat(cost.toFixed(2))).toBe(536.50);
        });
        it('Zero Storage DB', () => {
            const cost = calculateDatabaseCost(0, 'SERVERLESS');
            expect(parseFloat(cost.toFixed(2))).toBe(87.60);
        });
    });
});
