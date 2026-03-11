# CFO Bot: System Specification (SSOT)

## 1. Overview
The CFO Bot is a cloud cost calculator agent that estimates monthly cloud infrastructure costs based on user inputs. This document serves as the exact specification (Single Source of Truth) for the application's components, pricing logic, and architecture.

## 2. Cloud Components & Pricing Models
The calculator will model a generic cloud provider with four primary resource categories. All costs are estimated on a monthly basis (assumed 730 hours/month).

### 2.1. Compute (Virtual Machines)
Users can select the instance type and integer quantity.
- **General Purpose (4 vCPU, 16GB RAM):** $0.10 / hour per instance (~$73.00/month)
- **Compute Optimized (8 vCPU, 16GB RAM):** $0.20 / hour per instance (~$146.00/month)
- **Memory Optimized (4 vCPU, 32GB RAM):** $0.15 / hour per instance (~$109.50/month)

### 2.2. Storage (Object Storage)
Users specify total storage in Gigabytes (GB).
- **Standard Tier:** $0.023 / GB per month
- **Infrequent Access Tier:** $0.0125 / GB per month
- **Archive Tier:** $0.004 / GB per month

### 2.3. Bandwidth (Network Data Transfer)
Users specify estimated outbound (egress) data transfer in GB. Inbound data (ingress) is free.
- **First 100 GB:** Free ($0.00)
- **101 GB to 10,000 GB:** $0.09 / GB
- **Over 10,000 GB:** $0.05 / GB

### 2.4. Database
Users select the database type and the total allocated storage limit.
- **Serverless Relational (Auto-scaling):** $0.12 / hour + $0.10 / per GB of storage per month
- **Provisioned Relational (Fixed Instance):** $0.25 / hour + $0.10 / per GB of storage per month
- **NoSQL Document DB:** $0.05 / hour + $0.25 / per GB of storage per month

## 3. Mathematical Cost Models 
The exact cost formulas that must be implemented in the logic engine:
- `Compute_Cost` = `Instance_Count` * `Hourly_Rate` * 730
- `Storage_Cost` = `Total_GB` * `Tier_Rate`
- `Bandwidth_Cost`:
  - If `GB` <= 100: 0.00
  - If 100 < `GB` <= 10000: `(GB - 100) * 0.09`
  - If `GB` > 10000: `(9900 * 0.09) + ((GB - 10000) * 0.05)`
- `Database_Cost` = `(Hourly_Rate * 730) + (Storage_GB * Tier_Storage_Rate)`
- `Total_Monthly_Cost` = `Compute_Cost` + `Storage_Cost` + `Bandwidth_Cost` + `Database_Cost`

## 4. Architectural Constraints & Technologies
- **Frontend / UI:** A responsive, interactive Single-Page Application (SPA) built using React.js + Vite. Will use Vanilla CSS (or Tailwind if configured later) for premium, rich styling.
- **Hosting:** Must be deployed to Google Firebase Hosting.
- **Core Logic:** A dedicated Javascript/Typescript "Pricing Engine" separate from UI state, ensuring 100% adherence to the cost formulas specified in Section 3.
- **Testing:** Unit tests must be written for the Pricing Engine to verify all edge cases (bandwidth tiers, zero quantities, etc).
- **Agent Orchestration:** Agent will generate the Implementation Plan and Test Specifications based strictly on this document.

## 5. UI/UX Requirements
- **Theme:** Modern, sleek "FinTech" aesthetic using curated, harmonious color palettes (e.g., sleek dark mode with vibrant accents), glassmorphism, and micro-animations.
- **Input Form:** Interactive sliders, dropdowns, and numeric inputs for all four resource categories.
- **Output:** Real-time Total Monthly Cost updates, showcasing an organized numerical breakdown of Compute, Storage, Network, and DB sub-totals.
