import { Link } from 'react-router-dom';

const CoinRow = ({ coin, isFavorite, toggleFavorite }) => {
  return (
    <tr className="border-t border-gray-800 hover:bg-gray-800/30">
      <td style={{ padding: '16px', textAlign: 'center' }}>
        <button onClick={() => toggleFavorite(coin.id)} style={{ color: isFavorite ? '#facc15' : '#4b5563', fontSize: '20px' }}>
          {isFavorite ? '★' : '☆'}
        </button>
      </td>
      <td style={{ padding: '16px' }}>
        <Link to={`/coin/${coin.id}`} className="flex items-center gap-3">
          <img src={coin.image} style={{ width: '24px', height: '24px' }} alt="" />
          <div className="flex flex-col">
            <span className="font-bold text-white">{coin.name}</span>
            <span className="text-gray-500 text-[10px] uppercase">{coin.symbol}</span>
          </div>
        </Link>
      </td>
      <td style={{ padding: '16px', textAlign: 'right', fontFamily: 'monospace' }}>
        ${coin.current_price?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </td>
      <td style={{ padding: '16px', textAlign: 'right', fontWeight: 'bold' }}>
        <span style={{ color: coin.price_change_percentage_24h > 0 ? '#4ade80' : '#f87171' }}>
          {coin.price_change_percentage_24h?.toFixed(2)}%
        </span>
      </td>
    </tr>
  );
};

export default CoinRow;