const CoinRow = ({ coin }) => {
  return (
    <tr className="border-t border-gray-800 hover:bg-gray-800/30 transition-colors">
      <td className="p-4 flex items-center gap-3">
        <img src={coin.image} alt={coin.name} className="w-6 h-6" />
        <div>
          <span className="font-bold block leading-none">{coin.name}</span>
          <span className="text-gray-500 uppercase text-xs">{coin.symbol}</span>
        </div>
      </td>
      
      <td className="p-4 font-mono font-medium">
        ${coin.current_price?.toLocaleString()}
      </td>
      
      {/* Aqui é onde estava o erro. O className precisa estar dentro da tag <td> */}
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