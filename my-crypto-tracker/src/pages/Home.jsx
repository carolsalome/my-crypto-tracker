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
      const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false')
      const data = await response.json()
      setCoins(data)
      setLoading(false)
    } catch (error) {
      console.error(error)
      setLoading(false)
    }
  }

  useEffect(() => { fetchCoins() }, [])

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  )

  const toggleFavorite = (id) => {
    const updatedFavs = favorites.includes(id) 
      ? favorites.filter(favId => favId !== id) 
      : [...favorites, id];
    setFavorites(updatedFavs);
    localStorage.setItem('crypto_favs', JSON.stringify(updatedFavs));
  };

  const sortedCoins = [...filteredCoins].sort((a, b) => favorites.includes(b.id) - favorites.includes(a.id));

  return (
    <div className="p-4 md:p-8 min-h-screen bg-gray-950 text-white">
      <header className="mb-10 text-center max-w-md mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent inline-block mb-8">Crypto Tracker</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <input type="text" placeholder="Search coins..." className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 outline-none" onChange={(e) => setSearch(e.target.value)} />
          <button onClick={() => {setLoading(true); fetchCoins();}} className="bg-orange-500 px-6 py-3 rounded-xl font-bold">Refresh</button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden">
          <div style={{ width: '100%', overflowX: 'auto', display: 'block' }}>
            <table style={{ width: '100%', minWidth: '700px', borderCollapse: 'collapse' }}>
              <thead className="bg-gray-800/50 text-gray-400 text-[10px] uppercase font-bold">
                <tr>
                  <th style={{ padding: '16px', width: '60px', textAlign: 'center' }}>★</th>
                  <th style={{ padding: '16px', textAlign: 'left' }}>ASSET</th>
                  <th style={{ padding: '16px', textAlign: 'right' }}>PRICE (USD)</th>
                  <th style={{ padding: '16px', textAlign: 'right' }}>24H CHANGE</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="4" style={{ padding: '80px', textAlign: 'center' }}>Loading...</td></tr>
                ) : (
                  sortedCoins.map(coin => (
                    <CoinRow key={coin.id} coin={coin} isFavorite={favorites.includes(coin.id)} toggleFavorite={toggleFavorite} />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home