import { useState, useEffect } from 'react'

type Donnees = {
  temperature_2m: number
  relative_humidity_2m: number
  wind_speed_10m: number
}

const URL_METEO =
  'https://api.open-meteo.com/v1/forecast?latitude=-18.88&longitude=47.51' +
  '&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto'

function Meteo() {
  const [meteo, setMeteo] = useState<Donnees | null>(null)
  const [erreur, setErreur] = useState(false)

  useEffect(() => {
    fetch(URL_METEO)
      .then(reponse => {
        if (!reponse.ok) throw new Error('Erreur API')
        return reponse.json()
      })
      .then(json => setMeteo(json.current))
      .catch(() => setErreur(true))
  }, [])

  return (
    <section className="carte">
      <h2>Météo</h2>
      {erreur && <p>Météo indisponible</p>}
      {!erreur && !meteo && <p>Chargement...</p>}
      {meteo && (
        <>
          <p>Antananarivo : <strong>{meteo.temperature_2m} °C</strong></p>
          <p>Humidité : {meteo.relative_humidity_2m} %</p>
          <p>Vent : {meteo.wind_speed_10m} km/h</p>
        </>
      )}
    </section>
  )
}

export default Meteo