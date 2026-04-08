import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CoinChart = () => {
  const { id } = useParams();
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7&interval=daily`
        );
        const data = await response.json();
        
        // A API manda os dados como [timestamp, preco]. Precisamos formatar para o Recharts:
        const formattedData = data.prices.map((price) => ({
          date: new Date(price[0]).toLocaleDateString(),
          price: price[1],
        }));
        
        setChartData(formattedData);
      } catch (error) {
        console.error("Erro ao carregar gráfico:", error);
      }
    };

    fetchChartData();
  }, [id]);

  return (
    <div className="h-[250px] md:h-[350px] w-full bg-gray-800/30 p-2 md:p-4 rounded-2xl border border-gray-700 mt-8">
    <h3 className="text-gray-400 text-[10px] md:text-sm font-bold mb-4 uppercase">Last 7 Days Trend</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="date" hide />
          <YAxis hide domain={['auto', 'auto']} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '8px' }}
            itemStyle={{ color: '#f97316' }}
            formatter={(value) => [`$${value.toLocaleString()}`, 'Price']}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#f97316" 
            strokeWidth={3} 
            dot={false}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CoinChart;