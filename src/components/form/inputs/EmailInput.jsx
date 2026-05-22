function EmailInput({ value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="email" className="text-sm font-semibold text-slate-700">
        Correo electrónico
      </label>
      <input
        id="email"
        name="email"
        value={value}
        onChange={onChange}
        type="email"
        required
        className="rounded-[1.5rem] border border-amber-100 bg-[#fffaf3] px-4 py-3 text-slate-900 shadow-[0_15px_35px_-24px_rgba(120,63,15,0.55)] outline-none transition duration-300 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 input-amber"
        placeholder="ejemplo@correo.com"
      />
    </div>
  )
}

export default EmailInput
