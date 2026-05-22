import './App.css'
import Formulario from './components/form/Formulario.jsx'

function App() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.16),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(251,191,36,0.12),transparent_20%)]">
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(255,250,238,0.95),transparent)]" />
        <Formulario />
      </div>
    </main>
  )
}

export default App

