# CFO Bot: Test Specifications

This document outlines the strict test cases the pricing engine must pass to guarantee mathematical accuracy against the SSOT.

## 1. Compute Cost Verification

| Case Name | Instance Type | Quantity | Expected Cost | Formula Note |
| :--- | :--- | :--- | :--- | :--- |
| Single Gen Purpose | General Purpose | 1 | $73.00 | 1 * 0.10 * 730 |
| Multiple Compute Opt | Compute Optimized | 3 | $438.00 | 3 * 0.20 * 730 |
| Zero Instances | Memory Optimized | 0 | $0.00 | 0 * 0.15 * 730 |

## 2. Storage Cost Verification

| Case Name | Storage Tier | Gigabytes | Expected Cost | Formula Note |
| :--- | :--- | :--- | :--- | :--- |
| High Standard | Standard | 1000 | $23.00 | 1000 * 0.023 |
| Mid Infrequent | Infrequent | 500 | $6.25 | 500 * 0.0125 |
| Deep Archive | Archive | 50000 | $200.00 | 50000 * 0.004 |
| Zero Storage | Standard | 0 | $0.00 | 0 * 0.023 |

## 3. Bandwidth Verification

| Case Name | Outbound GB | Expected Cost | Formula Note |
| :--- | :--- | :--- | :--- |
| Zero Bandwidth | 0 | $0.00 | |
| Within Free Tier | 85 | $0.00 | |
| Exact Free Limit | 100 | $0.00 | |
| Tier 2 Edge | 101 | $0.09 | (101-100) * 0.09 |
| Mid Tier 2 | 5000 | $441.00 | (5000-100) * 0.09 |
| Exact Tier 2 Limit | 10000 | $891.00 | 9900 * 0.09 |
| Tier 3 Edge | 10001 | $891.05 | (9900 * 0.09) + (1 * 0.05) |
| Large Tier 3 | 50000 | $2891.00 | (9900 * 0.09) + (40000 * 0.05) |

## 4. Database Cost Verification

| Case Name | DB Type | Storage GB | Expected Cost | Formula Note |
| :--- | :--- | :--- | :--- | :--- |
| Serverless DB | Serverless Relational | 50 | $92.60 | (0.12 * 730) + (50 * 0.10) |
| Provisioned DB | Provisioned Relational | 500 | $232.50 | (0.25 * 730) + (500 * 0.10) |
| Large NoSQL | NoSQL Document DB | 2000 | $536.50 | (0.05 * 730) + (2000 * 0.25) |
| Zero Storage DB | Serverless Relational | 0 | $87.60 | (0.12 * 730) + (0 * 0.10) |

## Automated Testing Requirement
These exact values must be asserted within a modern JS testing framework (Vitest/Jest) on the pure pricing logic functions. Floating point arithmetic issues should be handled correctly (e.g., using `parseFloat(cost.toFixed(2))`).
