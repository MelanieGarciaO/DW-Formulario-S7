function NombreInput({ value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="nombre" className="text-sm font-semibold text-slate-700">
        Nombre completo
      </label>
      <input
        id="nombre"
        name="nombre"
        value={value}
        onChange={onChange}
        type="text"
        required
        className="rounded-[1.5rem] border border-amber-100 bg-[#fffaf3] px-4 py-3 text-slate-900 shadow-[0_15px_35px_-24px_rgba(120,63,15,0.55)] outline-none transition duration-300 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 input-amber"
        placeholder="Ej. Ana Pérez"
      />
    </div>
  )
}

export default NombreInput
