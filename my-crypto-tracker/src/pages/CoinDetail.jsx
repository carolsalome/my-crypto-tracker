import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CoinChart from '../components/CoinChart';

function CoinDetail() {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoinDetail = async () => {
      try {
        const response = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`);
        const data = await response.json();
        setCoin(data);
        setLoading(false);
      } catch (error) {
        console.error("Erro:", error);
        setLoading(false);
      }
    };
    fetchCoinDetail();
  }, [id]);

  if (loading) return <div className="p-20 text-center text-gray-400 animate-pulse text-xl">Loading...</div>;
  if (!coin) return <div className="p-20 text-center text-red-500">Coin not found!</div>;

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Botão Voltar */}
        <Link to="/" className="text-orange-500 hover:text-orange-400 transition-colors inline-flex items-center gap-2 mb-6">
          ← Back to Market
        </Link>

        {/* Card Principal */}
        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 md:p-8 shadow-2xl">
          
          {/* Header da Moeda */}
          <div className="flex flex-col md:flex-row items-center gap-6 mb-10 text-center md:text-left">
            <img src={coin.image.large} alt={coin.name} className="w-20 h-20 md:w-24 md:h-24 shadow-lg" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold flex items-center gap-3 justify-center md:justify-start">
                {coin.name} 
                <span className="text-gray-500 uppercase text-xl md:text-2xl font-light">{coin.symbol}</span>
              </h1>
              <div className="mt-2 inline-block bg-orange-500/10 text-orange-500 px-3 py-1 rounded-full text-sm font-bold border border-orange-500/20">
                Rank #{coin.market_cap_rank}
              </div>
            </div>
          </div>

          {/* Cards de Preço (Grid 1x1 no mobile, 1x2 no desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            <div className="bg-gray-800/40 p-6 rounded-2xl border border-gray-700/50 flex flex-col justify-center">
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Current Price</p>
              <p className="text-2xl md:text-3xl font-bold font-mono">
                ${coin.market_data.current_price.usd.toLocaleString()}
              </p>
            </div>
            
            <div className="bg-gray-800/40 p-6 rounded-2xl border border-gray-700/50 flex flex-col justify-center">
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Market Cap</p>
              <p className="text-2xl md:text-3xl font-bold font-mono">
                ${coin.market_data.market_cap.usd.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Área do Gráfico */}
          <div className="mt-8">
             <CoinChart />
          </div>

          {/* Descrição */}
          <div className="mt-10 border-t border-gray-800 pt-8">
            <h3 className="text-xl font-bold mb-4 text-orange-500">About {coin.name}</h3>
            <div 
              className="text-gray-300 leading-relaxed text-sm md:text-base prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: coin.description.en.split(". ").slice(0, 3).join(". ") + "." }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default CoinDetail;