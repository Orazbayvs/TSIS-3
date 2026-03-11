import { useEffect, useState } from 'react';

interface CostBreakdownProps {
    costs: {
        computeCost: number;
        storageCost: number;
        bandwidthCost: number;
        databaseCost: number;
        total: number;
    };
}

export function CostBreakdown({ costs }: CostBreakdownProps) {
    const [animateId, setAnimateId] = useState(0);

    // Trigger re-animation on cost change
    useEffect(() => {
        setAnimateId(prev => prev + 1);
    }, [costs.total]);

    const formatCurrency = (val: number) =>
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

    return (
        <div className="glass-panel results-dashboard">
            <h2>Estimated Monthly Costs</h2>

            <div className="cost-row">
                <span className="cost-label">Compute</span>
                <span className="cost-value">{formatCurrency(costs.computeCost)}</span>
            </div>

            <div className="cost-row">
                <span className="cost-label">Storage</span>
                <span className="cost-value">{formatCurrency(costs.storageCost)}</span>
            </div>

            <div className="cost-row">
                <span className="cost-label">Bandwidth</span>
                <span className="cost-value">{formatCurrency(costs.bandwidthCost)}</span>
            </div>

            <div className="cost-row">
                <span className="cost-label">Database</span>
                <span className="cost-value">{formatCurrency(costs.databaseCost)}</span>
            </div>

            <div className="total-cost-row">
                <span className="total-label">Subtotal</span>
                <span key={animateId} className="total-value animate-value">
                    {formatCurrency(costs.total)}
                </span>
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                <small>Estimates are based on 730 hours per month. For informational purposes only.</small>
            </div>
        </div>
    );
}
