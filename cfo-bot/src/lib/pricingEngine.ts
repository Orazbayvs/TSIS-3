// Compute Tier Definitions
export const COMPUTE_TIERS = {
    GENERAL_PURPOSE: { id: 'general', name: 'General Purpose (4 vCPU, 16GB)', hourly: 0.10 },
    COMPUTE_OPTIMIZED: { id: 'compute', name: 'Compute Optimized (8 vCPU, 16GB)', hourly: 0.20 },
    MEMORY_OPTIMIZED: { id: 'memory', name: 'Memory Optimized (4 vCPU, 32GB)', hourly: 0.15 }
};

export function calculateComputeCost(instances: number, typeId: keyof typeof COMPUTE_TIERS): number {
    if (!instances || instances <= 0) return 0;
    const rate = COMPUTE_TIERS[typeId].hourly;
    return instances * rate * 730;
}

// Storage Tier Definitions
export const STORAGE_TIERS = {
    STANDARD: { id: 'standard', name: 'Standard', perGB: 0.023 },
    INFREQUENT: { id: 'infrequent', name: 'Infrequent Access', perGB: 0.0125 },
    ARCHIVE: { id: 'archive', name: 'Archive', perGB: 0.004 }
};

export function calculateStorageCost(gb: number, tierId: keyof typeof STORAGE_TIERS): number {
    if (!gb || gb <= 0) return 0;
    return gb * STORAGE_TIERS[tierId].perGB;
}

// Bandwidth Validation Model
export function calculateBandwidthCost(gb: number): number {
    if (!gb || gb <= 100) return 0;
    if (gb <= 10000) {
        return (gb - 100) * 0.09;
    }
    // over 10000: first 9900 billed at 0.09, rest at 0.05
    return (9900 * 0.09) + ((gb - 10000) * 0.05);
}

// Database Tier Definitions
export const DB_TIERS = {
    SERVERLESS: { id: 'serverless', name: 'Serverless Relational', hourly: 0.12, storagePerGB: 0.10 },
    PROVISIONED: { id: 'provisioned', name: 'Provisioned Relational', hourly: 0.25, storagePerGB: 0.10 },
    NOSQL: { id: 'nosql', name: 'NoSQL Document', hourly: 0.05, storagePerGB: 0.25 }
};

export function calculateDatabaseCost(gb: number, tierId: keyof typeof DB_TIERS): number {
    const db = DB_TIERS[tierId];
    const computeCost = db.hourly * 730;
    const storageCost = gb > 0 ? gb * db.storagePerGB : 0;
    return computeCost + storageCost;
}

export function calculateTotalCost(
    compute: { instances: number, type: keyof typeof COMPUTE_TIERS },
    storage: { gb: number, type: keyof typeof STORAGE_TIERS },
    bandwidth: { gb: number },
    database: { gb: number, type: keyof typeof DB_TIERS }
) {
    const computeCost = calculateComputeCost(compute.instances, compute.type);
    const storageCost = calculateStorageCost(storage.gb, storage.type);
    const bandwidthCost = calculateBandwidthCost(bandwidth.gb);
    const databaseCost = calculateDatabaseCost(database.gb, database.type);

    return {
        computeCost,
        storageCost,
        bandwidthCost,
        databaseCost,
        total: computeCost + storageCost + bandwidthCost + databaseCost
    };
}
