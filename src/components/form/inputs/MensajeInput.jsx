function MensajeInput({ value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="mensaje" className="text-sm font-semibold text-slate-700">
        Mensaje / Detalles
      </label>
      <textarea
        id="mensaje"
        name="mensaje"
        value={value}
        onChange={onChange}
        rows="5"
        required
        className="resize-none rounded-[1.5rem] border border-amber-100 bg-[#fffaf3] px-4 py-3 text-slate-900 shadow-[0_15px_35px_-24px_rgba(120,63,15,0.55)] outline-none transition duration-300 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 input-amber"
        placeholder="Cuéntanos qué servicio necesitas o cuál es tu idea."
      />
    </div>
  )
}

export default MensajeInput
