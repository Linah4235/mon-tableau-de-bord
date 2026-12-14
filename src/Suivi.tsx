import { useState, useEffect } from 'react'
import type { SyntheticEvent } from 'react'

type Seance = { id: string; matiere: string; minutes: number }

function Suivi() {
  const [seances, setSeances] = useState<Seance[]>(() =>
    JSON.parse(localStorage.getItem('seances') ?? '[]')
  )
  const [matiere, setMatiere] = useState('')
  const [minutes, setMinutes] = useState('')

  useEffect(() => {
    localStorage.setItem('seances', JSON.stringify(seances))
  }, [seances])

  function ajouter(e: SyntheticEvent) {
    e.preventDefault()
    if (matiere.trim() === '' || Number(minutes) <= 0) return
    setSeances([...seances, { id: crypto.randomUUID(), matiere: matiere.trim(), minutes: Number(minutes) }])
    setMatiere('')
    setMinutes('')
  }

  const totaux: Record<string, number> = {}
  for (const s of seances) {
    totaux[s.matiere] = (totaux[s.matiere] ?? 0) + s.minutes
  }

  return (
    <section className="carte">
      <h2>Mes révisions</h2>
      <form onSubmit={ajouter}>
        <input value={matiere} onChange={e => setMatiere(e.target.value)} placeholder="Matière" />
        <input type="number" min="1" value={minutes} onChange={e => setMinutes(e.target.value)} placeholder="Minutes" />
        <button>Ajouter</button>
      </form>
      <ul>
        {Object.entries(totaux).map(([nom, total]) => (
          <li key={nom}>{nom} : <strong>{total} min</strong></li>
        ))}
      </ul>
      {seances.length > 0 && (
        <button onClick={() => setSeances(seances.slice(0, -1))}>Annuler la dernière</button>
      )}
    </section>
  )
}

export default Suivi