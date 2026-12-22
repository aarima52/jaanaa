import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import languages from './utils/languageData.json'
import { loadFonts } from './utils/fonts'
import { buildAtlas } from './utils/textAtlas'
import { buildFlower } from './utils/petalCoordinates'
import Experience from './components/Experience'

export default function App() {
  const [data, setData] = useState(null)
  const [playId, setPlayId] = useState(0)
  const [showNote, setShowNote] = useState(false)

  useEffect(() => {
    let alive = true
    loadFonts().then((stacks) => {
      const atlas = buildAtlas(languages, stacks)
      const small = Math.min(window.innerWidth, window.innerHeight) < 700
      const t0 = performance.now()
      const flower = buildFlower(atlas.entries, { density: small ? 0.6 : 1 })
      console.info(`[flower] ${flower.count} sentences · ${flower.languages} languages · ${(performance.now() - t0) | 0} ms`)
      if (alive) setData({ atlas, flower })
    }).catch((error) => console.error('Unable to prepare the flower:', error))
    const onKey = (e) => {
      if (e.key === 'r' || e.key === 'R') {
        setShowNote(false)
        setPlayId((n) => n + 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { alive = false; window.removeEventListener('keydown', onKey) }
  }, [])

  useEffect(() => {
    setShowNote(false)
    const timer = window.setTimeout(() => setShowNote(true), 30500)
    return () => window.clearTimeout(timer)
  }, [playId])

  return <>
    <Canvas dpr={[1, 2]} gl={{ antialias: false, powerPreference: 'high-performance' }} camera={{ fov: 38, near: 0.05, far: 250, position: [3, 2, 4] }}>
      {data && <Experience key={playId} atlas={data.atlas} flower={data.flower} playId={playId} />}
    </Canvas>
    <button className="replay" onClick={() => { setShowNote(false); setPlayId((n) => n + 1) }}>↻ Replay bloom</button>
    <section className={`jaana-note ${showNote ? 'show' : ''}`}>
      <h1>For Jaana, with care 🌷</h1>
      <p>I wish you could see yourself with kinder eyes. Your past does not make you damaged, dirty, or less deserving of love. Your worth is not a prize someone can take away, and it is not measured by your relationship history.</p>
      <p>Please don't place me above you and yourself beneath me. I am not better than you. You don't have to prove that you're as “pure” as anyone else. I don't expect a perfect past. I value honesty, respect, kindness, and two people who can understand each other.</p>
      <p>Someone leaving does not mean you were not enough. You can learn from what happened without blaming yourself for everything. You are allowed to heal slowly. You deserve gentleness — especially from yourself.</p>
      <p className="tl">Hindi nababawasan ang halaga mo dahil sa nakaraan mo.</p><p className="tiny">Your worth is not diminished by your past.</p>
      <p className="tl">Hindi mo kailangang maging perpekto para maging karapat-dapat mahalin.</p><p className="tiny">You don't have to be perfect to deserve love.</p>
    </section>
  </>
}
