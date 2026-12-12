import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import { prepareGlobalMetrics } from "../../utils/experimentMetrics.js";

function GlobalAccuracyChart({ experiment }) {

    const data = prepareGlobalMetrics(experiment);

    if (data.length === 0) {
        return <p>No evaluation data available.</p>;
    }

    return (
        <section className="card">
            <h2>Global Model Accuracy</h2>

            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="round"
                        allowDecimals={false}
                    />

                    <YAxis
                        domain={[0, 100]}
                        unit="%"
                    />

                    <Tooltip />

                   <Line
                    dataKey="accuracy"
                    stroke="#4f46e5"
                    strokeWidth={2}
                    isAnimationActive={false}
                    />

                </LineChart>
            </ResponsiveContainer>
        </section>
    );
}

export default GlobalAccuracyChart;