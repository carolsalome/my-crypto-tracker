import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CoinChart = () => {
  const { id } = useParams();
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = await fetch(`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7&interval=daily`);
        const data = await response.json();
        const formattedData = data.prices.map((p) => ({ date: new Date(p[0]).toLocaleDateString(), price: p[1] }));
        setChartData(formattedData);
      } catch (error) { console.error("Erro gráfico:", error); }
    };
    fetchChartData();
  }, [id]);

  return (
    <div className="h-[250px] md:h-[350px] w-full bg-gray-800/30 p-4 rounded-2xl border border-gray-700 mt-8 min-h-[250px]">
      <h3 className="text-gray-400 text-[10px] md:text-sm font-bold mb-4 uppercase">Last 7 Days Trend</h3>
      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis dataKey="date" hide />
            <YAxis hide domain={['auto', 'auto']} />
            <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '8px' }} />
            <Line type="monotone" dataKey="price" stroke="#f97316" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-full flex items-center justify-center text-gray-600">Loading chart...</div>
      )}
    </div>
  );
};

export default CoinChart;