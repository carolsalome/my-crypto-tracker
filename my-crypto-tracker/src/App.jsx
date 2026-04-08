import { useState, useEffect } from 'react'
import CoinRow from './components/CoinRow';

function App() {
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  // 1. Estado para o termo de pesquisa
  const [search, setSearch] = useState('')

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

  // 2. Lógica de filtragem: filtramos o array original baseado no estado 'search'
  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  )

  return (
<div className="min-h-screen bg-gray-950 text-white p-8 font-sans">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent inline-block">
          Crypto Tracker
        </h1>
        
        <div className="mt-8 max-w-md mx-auto flex gap-2">
          <input
            type="text"
            placeholder="Search for a coin..."
            className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500 transition-colors"
            onChange={(e) => setSearch(e.target.value)}
          />
          
          {/* BOTÃO DE REFRESH */}
          <button 
            onClick={() => {
              setLoading(true); // Ativa o loading visual
              fetchCoins();     // Busca os dados novos
            }}
            disabled={loading} // Desativa o botão enquanto carrega
            className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors font-bold"
          >
            {loading ? '...' : 'Refresh'}
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
          {loading ? (
            <div className="p-20 text-center text-gray-400 animate-pulse text-xl">
              Loading market prices...
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-800/50 text-gray-400 text-sm uppercase">
                <tr>
                  <th className="p-4">Asset</th>
                  <th className="p-4">Price</th>
                  <th className="p-4 text-right">24h Change</th>
                </tr>
              </thead>
              <tbody>
                {/* AQUI ESTÁ A LÓGICA LIMPA: */}
                {filteredCoins.length > 0 ? (
                  filteredCoins.map((coin) => (
                    <CoinRow key={coin.id} coin={coin} />
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="p-10 text-center text-gray-500">
                      No coins found for "{search}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  )
}

export default App