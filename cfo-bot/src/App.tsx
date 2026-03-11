import { useState } from 'react'
import { ResourceCalculator } from './components/ResourceCalculator'
import { CostBreakdown } from './components/CostBreakdown'

function App() {
    const [costs, setCosts] = useState({
        computeCost: 0,
        storageCost: 0,
        bandwidthCost: 0,
        databaseCost: 0,
        total: 0
    });

    return (
        <div className="container">
            <div className="header">
                <h1>CFO Bot</h1>
                <p style={{ color: "var(--text-muted)", fontSize: "1.2rem" }}>
                    Intelligent Cloud Cost Estimation
                </p>
            </div>

            <div className="grid">
                <ResourceCalculator onCostUpdate={setCosts} />
                <CostBreakdown costs={costs} />
            </div>
        </div>
    )
}

export default App
