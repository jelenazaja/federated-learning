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
        <section>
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
                        type="linear"
                        dataKey="accuracy"
                        name="Global accuracy"
                        stroke="#6366f1"
                        strokeWidth={2}
                    />

                </LineChart>
            </ResponsiveContainer>
        </section>
    );
}

export default GlobalAccuracyChart;