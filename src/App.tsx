import './App.css'
import Taches from './Taches'
import Meteo from './Meteo'
import Suivi from './Suivi'

function App() {
  return (
    <main>
      <h1>Mon tableau de bord</h1>
      <div className="grille">
        <Meteo />
        <Taches />
        <Suivi />
      </div>
    </main>
  )
}

export default App