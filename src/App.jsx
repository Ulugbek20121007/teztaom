import Hero from './components/Hero.jsx'
import Menu from './components/Menu.jsx'

const foods = [
  { id: 1, name: 'Burger', price: 28000, emoji: '🍔' },
  { id: 2, name: 'Pitsa', price: 65000, emoji: '🍕' },
  { id: 3, name: 'Lavash', price: 30000, emoji: '🌯' },
  { id: 4, name: 'Hot-dog', price: 15000, emoji: '🌭' },
  { id: 5, name: 'Kartoshka fri', price: 12000, emoji: '🍟' },
  { id: 6, name: 'Osh', price: 40000, emoji: '🍛' },
  { id: 7, name: 'Shashlik', price: 18000, emoji: '🍢' },
  { id: 8, name: 'Cola', price: 8000, emoji: '🥤' },
]

function App() {
  return (
    <>
      <Hero />
      <Menu foods={foods} />
    </>
  )
}

export default App
