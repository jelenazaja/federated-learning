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

function GlobalLossChart({ experiment }) {

    const data = prepareGlobalMetrics(experiment);

    if (data.length === 0) {
        return <p>No evaluation data available.</p>;
    }

    return (
        <section className="card">

            <h2>Global Model Loss</h2>

             <ResponsiveContainer width="100%" height={300}>

                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="round"
                        allowDecimals={false}
                    />

                    <YAxis
                        domain={[0, "auto"]}
                    />

                    <Tooltip 
                        formatter={(value) => Number(value).toFixed(4)}
                    />

                    <Line
                        type="linear"
                        dataKey="loss"
                        name="Global loss"
                        stroke="#ef4444"
                        strokeWidth={2}
                    />
                    
                </LineChart>

             </ResponsiveContainer>

        </section>
    );
}

export default GlobalLossChart;