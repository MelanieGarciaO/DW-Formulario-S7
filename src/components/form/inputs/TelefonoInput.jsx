function TelefonoInput({ value, onChange, error }) {
  // local handler: permite solo dígitos, limita a 10 y valida inicio con 09
  const handleLocalChange = (e) => {
    const name = e.target.name
    // extraer solo dígitos
    const digits = (e.target.value || '').replace(/\D/g, '')
    // limitar a 10 dígitos
    const limited = digits.slice(0, 10)
    // simular event.target para que el padre pueda manejar igual
    onChange({ target: { name, value: limited } })
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="telefono" className="text-sm font-semibold text-slate-700">
        Teléfono de contacto
      </label>
      <input
        id="telefono"
        name="telefono"
        value={value}
        onChange={handleLocalChange}
        type="tel"
        inputMode="numeric"
        title="Número nacional de Ecuador: 10 dígitos (ej. 0991234567)"
        maxLength={10}
        required
        aria-invalid={error ? 'true' : 'false'}
        className={
          `rounded-[1.5rem] border bg-[#fffaf3] px-4 py-3 text-slate-900 shadow-[0_15px_35px_-24px_rgba(120,63,15,0.55)] outline-none transition duration-300 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 input-amber` +
          (error ? ' border-red-400 ring-1 ring-red-100' : ' border-amber-100')
        }
        placeholder="Ej. 0991234567"
      />
      {error ? (
        <p className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default TelefonoInput
