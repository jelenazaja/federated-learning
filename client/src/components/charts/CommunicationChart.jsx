import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import { prepareCommunicationMetrics } from "../../utils/experimentMetrics.js";

function CommunicationChart({ experiment }) {

    const data = prepareCommunicationMetrics(experiment);

    if (data.length === 0) {
        return <p>No communication data available.</p>;
    }

    return (
        <section className="card">

            <h2>Communication Costs per Round</h2>

            < ResponsiveContainer width="100%" height={300}>
            
                <BarChart data={data}>

                   <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="round"
                        allowDecimals={false}
                    />

                    <YAxis
                        domain={[0, "auto"]}
                        unit="MiB"
                    />

                    <Tooltip
                        formatter={(value) =>
                            `${Number(value).toFixed(2)} MiB`
                        }
                    />

                    <Legend />

                    <Bar
                        dataKey="upload"
                        stackId="communication"
                        name="Upload (MiB)"
                        fill="#3b82f6"
                    />

                    <Bar
                        dataKey="download"
                        stackId="communication"
                        name="Download (MiB)"
                        fill="#10b981"
                    />
                
                </BarChart>
            
            </ResponsiveContainer>

        </section>
    );
}

export default CommunicationChart;