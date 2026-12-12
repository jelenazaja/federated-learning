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
import { prepareTrainingMetrics } from "../../utils/experimentMetrics.js";

function TrainingDurationChart({ experiment }) {

    const data = prepareTrainingMetrics(experiment);

    if (data.length === 0) {
        return <p>No training data available.</p>;
    }

    return (
        <section className="card">

            <h2>Training and Evaluation Duration</h2>

            <ResponsiveContainer width="100%" height={300}>

                <BarChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="round"
                        allowDecimals={false}
                    />

                    <YAxis
                        domain={[0, "auto"]}
                        unit=" s"
                    />

                    <Tooltip
                        formatter={(value) =>
                            `${Number(value).toFixed(2)} s`
                        }
                    />

                    <Legend />

                    <Bar
                        dataKey="averageTrainingDuration"
                        name="Average client training"
                        fill="#6366f1"
                    />

                    <Bar
                        dataKey="evaluationDuration"
                        name="Server evaluation"
                        fill="#f59e0b"
                    />

                </BarChart>

            </ResponsiveContainer>

        </section>
    );
}

export default TrainingDurationChart;