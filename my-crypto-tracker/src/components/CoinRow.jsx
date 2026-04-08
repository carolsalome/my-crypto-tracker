import { Link } from 'react-router-dom';

// Adicionamos 'isFavorite' e 'toggleFavorite' aqui nas chaves
const CoinRow = ({ coin, isFavorite, toggleFavorite }) => {
  return (
    <tr className="border-t border-gray-800 hover:bg-gray-800/30 transition-colors">
      {/* Célula da Estrela */}
      <td className="p-4 w-12 text-center">
        <button 
          onClick={() => toggleFavorite(coin.id)}
          className={`text-2xl transition-all duration-300 hover:scale-125 ${
            isFavorite ? 'text-yellow-400' : 'text-gray-600 hover:text-gray-400'
          }`}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </td>

      <td className="p-4">
        <Link to={`/coin/${coin.id}`} className="flex items-center gap-3 hover:text-orange-400 transition-colors">
          <img src={coin.image} alt={coin.name} className="w-6 h-6" />
          <div>
            <span className="font-bold block leading-none">{coin.name}</span>
            <span className="text-gray-500 uppercase text-xs">{coin.symbol}</span>
          </div>
        </Link>
      </td>
      
      <td className="p-4 font-mono font-medium">
        ${coin.current_price?.toLocaleString()}
      </td>
      
      <td className={`p-4 text-right font-semibold ${
        coin.price_change_percentage_24h > 0 
          ? 'text-green-400 drop-shadow-[0_0_5px_rgba(74,222,128,0.5)]' 
          : 'text-red-400 drop-shadow-[0_0_5px_rgba(248,113,113,0.5)]'
      }`}>
        {coin.price_change_percentage_24h?.toFixed(2)}%
      </td>
    </tr>
  );
};

export default CoinRow;