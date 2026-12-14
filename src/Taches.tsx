import { useState, useEffect } from 'react'
import type { SyntheticEvent } from 'react'

type Tache = { id: string; texte: string; faite: boolean }

function Taches() {
  const [taches, setTaches] = useState<Tache[]>(() =>
    JSON.parse(localStorage.getItem('taches') ?? '[]')
  )
  const [texte, setTexte] = useState('')

  useEffect(() => {
    localStorage.setItem('taches', JSON.stringify(taches))
  }, [taches])

  function ajouter(e: SyntheticEvent) {
    e.preventDefault()
    if (texte.trim() === '') return
    setTaches([...taches, { id: crypto.randomUUID(), texte, faite: false }])
    setTexte('')
  }

  function cocher(id: string) {
    setTaches(taches.map(t => (t.id === id ? { ...t, faite: !t.faite } : t)))
  }

  function supprimer(id: string) {
    setTaches(taches.filter(t => t.id !== id))
  }

  return (
    <section className="carte">
      <h2>Mes tâches</h2>
      <form onSubmit={ajouter}>
        <input value={texte} onChange={e => setTexte(e.target.value)} placeholder="Nouvelle tâche" />
        <button>Ajouter</button>
      </form>
      <ul>
        {taches.map(t => (
          <li key={t.id}>
            <input type="checkbox" checked={t.faite} onChange={() => cocher(t.id)} />
            <span className={t.faite ? 'faite' : ''}> {t.texte} </span>
            <button onClick={() => supprimer(t.id)}>✕</button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Taches