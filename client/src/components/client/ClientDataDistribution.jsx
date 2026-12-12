import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function ClientDataDistribution({ distribution }) {

    if (!distribution) {
        return <p>Client data not initialized.</p>;
    }

    const chartData = distribution.map(
        (count, digit) => ({
            digit: String(digit),
            count: count
        })
    );

    return (
        <section className="card">

            <h2>Local Data Distribution</h2>

            {/* Bar chart */}
            <ResponsiveContainer width="100%" height={300}>

                <BarChart data={chartData}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="digit" />

                    <YAxis allowDecimals={false} />

                    <Tooltip />

                    <Bar
                        dataKey="count"
                        fill="#6366f1"
                        name="Number of samples"
                    />

                </BarChart>

            </ResponsiveContainer>

        </section>
    );
}

export default ClientDataDistribution;