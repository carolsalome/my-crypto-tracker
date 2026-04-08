import { useState, useEffect } from 'react'
import CoinRow from '../components/CoinRow'

function Home() {
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('crypto_favs');
    return saved ? JSON.parse(saved) : [];
  });

  const fetchCoins = async () => {
    try {
      const response = await fetch(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false'
      )
      const data = await response.json()
      setCoins(data)
      setLoading(false)
    } catch (error) {
      console.error("Erro ao buscar dados:", error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCoins()
  }, [])

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  )

  const toggleFavorite = (id) => {
    let updatedFavs;
    if (favorites.includes(id)) {
      updatedFavs = favorites.filter(favId => favId !== id);
    } else {
      updatedFavs = [...favorites, id];
    }
    setFavorites(updatedFavs);
    localStorage.setItem('crypto_favs', JSON.stringify(updatedFavs));
  };

  const sortedCoins = [...filteredCoins].sort((a, b) => {
    const aFav = favorites.includes(a.id);
    const bFav = favorites.includes(b.id);
    return bFav - aFav; 
  });

  return (
    <div className="p-4 md:p-8">
      <header className="mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent inline-block">
          Crypto Tracker
        </h1>
        
        {/* Container do input e botão agora fica em coluna no mobile e linha no desktop */}
        <div className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Search for a coin..."
            className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500 transition-colors"
            onChange={(e) => setSearch(e.target.value)}
          />
          <button 
            onClick={() => {
              setLoading(true);
              fetchCoins();
            }}
            disabled={loading}
            className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors font-bold w-full sm:w-auto"
          >
            {loading ? '...' : 'Refresh'}
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* O 'overflow-x-auto' é a mágica para a tabela não quebrar no celular */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-20 text-center text-gray-400 animate-pulse text-xl">
                Loading market prices...
              </div>
            ) : (
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead className="bg-gray-800/50 text-gray-400 text-xs md:text-sm uppercase">
                  <tr>
                    <th className="p-4 w-12 text-center">★</th>
                    <th className="p-4">Asset</th>
                    <th className="p-4">Price</th>
                    <th className="p-4 text-right">24h Change</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedCoins.length > 0 ? (
                    sortedCoins.map((coin) => (
                      <CoinRow 
                        key={coin.id} 
                        coin={coin} 
                        isFavorite={favorites.includes(coin.id)}
                        toggleFavorite={toggleFavorite}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="p-10 text-center text-gray-500">
                        No coins found for "{search}"
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home