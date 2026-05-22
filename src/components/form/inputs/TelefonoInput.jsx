function TelefonoInput({ value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="telefono" className="text-sm font-semibold text-slate-700">
        Teléfono de contacto
      </label>
      <input
        id="telefono"
        name="telefono"
        value={value}
        onChange={onChange}
        type="tel"
        inputMode="numeric"
        pattern="^(09\d{8}|0[2-7]\d{7})$"
        title="Número nacional de Ecuador: 0991234567 o 022345678"
        required
        className="rounded-[1.5rem] border border-amber-100 bg-[#fffaf3] px-4 py-3 text-slate-900 shadow-[0_15px_35px_-24px_rgba(120,63,15,0.55)] outline-none transition duration-300 focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
        placeholder="Ej. 0991234567"
      />
    </div>
  )
}

export default TelefonoInput
