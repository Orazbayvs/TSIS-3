import { useState, useEffect } from 'react';
import {
    COMPUTE_TIERS,
    STORAGE_TIERS,
    DB_TIERS,
    calculateTotalCost
} from '../lib/pricingEngine';

interface CalculatorProps {
    onCostUpdate: (costs: any) => void;
}

export function ResourceCalculator({ onCostUpdate }: CalculatorProps) {
    const [computeInstances, setComputeInstances] = useState(1);
    const [computeType, setComputeType] = useState<keyof typeof COMPUTE_TIERS>('GENERAL_PURPOSE');

    const [storageGB, setStorageGB] = useState(100);
    const [storageTier, setStorageTier] = useState<keyof typeof STORAGE_TIERS>('STANDARD');

    const [bandwidthGB, setBandwidthGB] = useState(50);

    const [dbTier, setDbTier] = useState<keyof typeof DB_TIERS>('SERVERLESS');
    const [dbStorageGB, setDbStorageGB] = useState(50);

    useEffect(() => {
        const costs = calculateTotalCost(
            { instances: computeInstances, type: computeType },
            { gb: storageGB, type: storageTier },
            { gb: bandwidthGB },
            { gb: dbStorageGB, type: dbTier }
        );
        onCostUpdate(costs);
    }, [computeInstances, computeType, storageGB, storageTier, bandwidthGB, dbTier, dbStorageGB, onCostUpdate]);

    return (
        <div className="glass-panel">
            <h2>1. Compute (Virtual Machines)</h2>
            <label>Instance Type</label>
            <select value={computeType} onChange={(e) => setComputeType(e.target.value as any)}>
                {Object.entries(COMPUTE_TIERS).map(([key, t]) => (
                    <option key={key} value={key}>{t.name} - ${t.hourly}/hr</option>
                ))}
            </select>
            <label>Number of Instances: {computeInstances}</label>
            <input
                type="range"
                min="0" max="100"
                value={computeInstances}
                onChange={(e) => setComputeInstances(Number(e.target.value))}
            />

            <h2 style={{ marginTop: '2rem' }}>2. Storage (Object Storage)</h2>
            <label>Storage Tier</label>
            <select value={storageTier} onChange={(e) => setStorageTier(e.target.value as any)}>
                {Object.entries(STORAGE_TIERS).map(([key, t]) => (
                    <option key={key} value={key}>{t.name} - ${t.perGB}/GB</option>
                ))}
            </select>
            <label>Total Gigabytes: {storageGB} GB</label>
            <input
                type="range"
                min="0" max="50000" step="10"
                value={storageGB}
                onChange={(e) => setStorageGB(Number(e.target.value))}
            />

            <h2 style={{ marginTop: '2rem' }}>3. Network Bandwidth (Outbound)</h2>
            <label>Outbound Data: {bandwidthGB} GB</label>
            <input
                type="range"
                min="0" max="20000" step="10"
                value={bandwidthGB}
                onChange={(e) => setBandwidthGB(Number(e.target.value))}
            />

            <h2 style={{ marginTop: '2rem' }}>4. Database</h2>
            <label>Database Type</label>
            <select value={dbTier} onChange={(e) => setDbTier(e.target.value as any)}>
                {Object.entries(DB_TIERS).map(([key, t]) => (
                    <option key={key} value={key}>{t.name} - ${t.hourly}/hr + ${t.storagePerGB}/GB</option>
                ))}
            </select>
            <label>Allocated Storage: {dbStorageGB} GB</label>
            <input
                type="range"
                min="0" max="5000" step="10"
                value={dbStorageGB}
                onChange={(e) => setDbStorageGB(Number(e.target.value))}
            />
        </div>
    );
}
