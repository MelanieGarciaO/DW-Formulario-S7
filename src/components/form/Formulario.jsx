import { useState } from 'react'
import EmailInput from './inputs/EmailInput.jsx'
import MensajeInput from './inputs/MensajeInput.jsx'
import NombreInput from './inputs/NombreInput.jsx'
import SuccessScreen from './SuccessScreen.jsx'
import TelefonoInput from './inputs/TelefonoInput.jsx'

function Formulario() {
  const [formValues, setFormValues] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setIsSubmitted(true)
  }

  const handleReset = () => {
    setFormValues({ nombre: '', email: '', telefono: '', mensaje: '' })
    setIsSubmitted(false)
  }

  if (isSubmitted) {
    return <SuccessScreen nombre={formValues.nombre} onReset={handleReset} />
  }

  return (
    <section className="mx-auto flex min-h-screen max-w-4xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <article className="w-full rounded-[2rem] border border-amber-100 bg-[#fff7ed]/95 p-8 shadow-[0_30px_90px_-55px_rgba(122,73,11,0.48)] ring-1 ring-amber-200/70 md:p-10">
        <header className="mb-8 space-y-4 fade-in">
          <p className="inline-flex rounded-full bg-amber-100 px-4 py-1 text-sm font-semibold text-amber-800 shadow-sm shadow-amber-100/40">
            Cafetería boutique
          </p>
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Solicitud de asesoría para tu cafetería boutique
            </h1>
            <p className="max-w-2xl text-slate-600">
              Completa los datos para que nuestro equipo pueda contactarte y cotizar una propuesta personalizada con estilo y calidez.
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <NombreInput value={formValues.nombre} onChange={handleChange} />
          <EmailInput value={formValues.email} onChange={handleChange} />
          <TelefonoInput value={formValues.telefono} onChange={handleChange} />
          <MensajeInput value={formValues.mensaje} onChange={handleChange} />

          <div className="flex flex-col gap-3 rounded-[1.75rem] border border-amber-100 bg-amber-50/70 p-5 text-slate-700 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm">
              Tus datos se usan solo para responder tu consulta.
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-2xl bg-amber-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-amber-500/20 transition hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              Enviar solicitud
            </button>
          </div>
        </form>
      </article>
    </section>
  )
}

export default Formulario
