function SuccessScreen({ nombre, onReset }) {
  return (
    <section className="mx-auto flex min-h-screen max-w-4xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <article className="w-full rounded-[2rem] border border-amber-100 bg-[#fff7ed]/95 p-8 text-slate-900 shadow-[0_30px_90px_-55px_rgba(122,73,11,0.48)] ring-1 ring-amber-200/70 md:p-10">
        <header className="mb-6 space-y-4">
          <p className="coffee-badge inline-flex rounded-full bg-amber-100 px-4 py-1 text-sm font-semibold text-amber-800 shadow-sm shadow-amber-100/40">
            <svg className="coffee-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M3 7h13v5a4 4 0 01-4 4H7a4 4 0 01-4-4V7z" stroke="#7C4A12" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M20 9.5a3.5 3.5 0 01-3.5 3.5" stroke="#7C4A12" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Envío exitoso
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Gracias, {nombre || 'cliente'}
          </h1>
          <p className="max-w-2xl text-slate-600">
            Tu solicitud de asesoría boutique ha sido recibida con éxito. Te contactaremos pronto.
          </p>
        </header>

        <div className="space-y-6">
          <div className="rounded-3xl border border-amber-100 bg-amber-50/80 p-6 text-sm text-slate-800 shadow-sm">
            <p className="font-semibold text-amber-800">Resumen de tu solicitud</p>
            <p>Gracias por confiar en nosotros para hacer crecer tu cafetería boutique con una propuesta cuidada.</p>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center rounded-2xl bg-amber-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-amber-500/20 transition hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
          >
            Enviar otro mensaje
          </button>
        </div>
      </article>
    </section>
  )
}

export default SuccessScreen
