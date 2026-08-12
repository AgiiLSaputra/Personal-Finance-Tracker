import { useState } from 'react'
import { motion } from 'framer-motion'

const EXPENSE_CATEGORIES = [
  { id: 'makan', name: 'Makan', icon: 'restaurant' },
  { id: 'transport', name: 'Transport', icon: 'directions_bus' },
  { id: 'hiburan', name: 'Hiburan', icon: 'movie' },
  { id: 'pendidikan', name: 'Pendidikan', icon: 'school' },
  { id: 'pulsa', name: 'Pulsa/Kuota', icon: 'wifi' },
  { id: 'kos', name: 'Kos/Tempat Tinggal', icon: 'home' },
  { id: 'belanja', name: 'Belanja/Jajan', icon: 'shopping_bag' },
  { id: 'kesehatan', name: 'Kesehatan', icon: 'local_hospital' },
  { id: 'lainnya', name: 'Lainnya', icon: 'more_horiz' }
]

const INCOME_CATEGORIES = [
  { id: 'saku', name: 'Uang Saku/Kiriman', icon: 'savings' },
  { id: 'gaji', name: 'Gaji/Freelance', icon: 'payments' },
  { id: 'beasiswa', name: 'Beasiswa', icon: 'school' },
  { id: 'lainnya', name: 'Lainnya', icon: 'more_horiz' }
]

function TransactionForm({ onSubmit, inline, onClose }) {
  const [type, setType] = useState('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!amount || !category) return
    
    onSubmit({
      type,
      amount: parseInt(amount),
      category,
      date
    })

    if (!inline) {
      setAmount('')
      setCategory('')
    } else {
      setAmount('')
      setCategory('')
    }
  }

  if (inline) {
    return (
      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        onSubmit={handleSubmit} 
        className="flex flex-col gap-4"
      >
        <h3 className="font-headline-md text-headline-md text-on-surface font-bold mb-2">Tambah Cepat</h3>
        
        {/* Segmented Control */}
        <div className="flex rounded-xl bg-surface-container p-1">
          <button 
            type="button"
            onClick={() => {
              setType('expense')
              setCategory('')
            }}
            className={`flex-1 py-2 text-center rounded-lg font-body-sm text-body-sm transition-all font-semibold ${
              type === 'expense'
                ? 'bg-expense-red text-white shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Pengeluaran
          </button>
          <button 
            type="button"
            onClick={() => {
              setType('income')
              setCategory('')
            }}
            className={`flex-1 py-2 text-center rounded-lg font-body-sm text-body-sm transition-all font-semibold ${
              type === 'income'
                ? 'bg-income-green text-white shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Pemasukan
          </button>
        </div>

        {/* Nominal */}
        <div>
          <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase mb-1">
            Nominal (IDR)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-headline-md text-headline-md text-on-surface-variant font-bold">
              Rp
            </span>
            <input 
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              required
              min="1"
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-border-subtle bg-surface-bright text-on-surface font-headline-md text-headline-md font-bold focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
            />
          </div>
        </div>

        {/* Kategori Select */}
        <div>
          <label className="block font-label-caps text-label-caps text-on-surface-variant uppercase mb-1">
            Kategori
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-border-subtle bg-surface-bright text-on-surface font-body-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all cursor-pointer"
          >
            <option value="">Pilih Kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="mt-2 w-full bg-primary text-on-primary font-body-lg text-body-lg font-bold py-3 rounded-xl hover:bg-primary-container transition-colors shadow-sm flex items-center justify-center gap-2 active:scale-95"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Simpan Transaksi
        </motion.button>
      </motion.form>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white border border-border-subtle rounded-2xl p-6 shadow-lg"
    >
      {/* Mobile Header */}
      <div className="md:hidden flex justify-between items-center mb-6 border-b border-border-subtle pb-4">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose} 
          className="text-primary p-2 rounded-full hover:bg-surface-container-low transition-colors active:opacity-80 flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </motion.button>
        <h1 className="font-headline-md text-headline-md text-primary font-bold">Tambah Transaksi</h1>
        <div className="w-8"></div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        
        {/* Segmented Type Toggle */}
        <div className="flex bg-surface-container rounded-xl p-1 relative">
          <button
            type="button"
            onClick={() => {
              setType('expense')
              setCategory('')
            }}
            className={`flex-1 py-2.5 px-4 rounded-lg font-body-lg text-body-lg font-semibold transition-all ${
              type === 'expense'
                ? 'bg-expense-red text-white shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Pengeluaran
          </button>
          <button
            type="button"
            onClick={() => {
              setType('income')
              setCategory('')
            }}
            className={`flex-1 py-2.5 px-4 rounded-lg font-body-lg text-body-lg font-semibold transition-all ${
              type === 'income'
                ? 'bg-income-green text-white shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Pemasukan
          </button>
        </div>

        {/* Amount Input */}
        <div className="flex flex-col gap-1.5">
          <label className="font-label-caps text-label-caps text-on-surface-variant uppercase font-semibold">
            Jumlah (IDR)
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-4 font-headline-md text-headline-md text-on-surface-variant font-bold">
              Rp
            </span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              required
              min="1"
              className="w-full h-14 pl-12 pr-4 rounded-xl border border-border-subtle bg-surface-bright focus:border-primary focus:ring-2 focus:ring-primary/20 font-display-balance text-display-balance text-on-surface outline-none transition-all placeholder:text-outline-variant font-bold"
            />
          </div>
        </div>

        {/* Category Grid */}
        <div className="flex flex-col gap-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant uppercase font-semibold">
            Kategori
          </label>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
            {categories.map((cat) => {
              const isSelected = category === cat.id
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all gap-1 h-20 ${
                    isSelected
                      ? 'border-primary bg-primary-container/10 text-primary font-bold shadow-sm'
                      : 'border-border-subtle bg-white text-on-surface-variant hover:bg-surface-container-low'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl">
                    {cat.icon}
                  </span>
                  <span className="font-body-sm text-body-sm text-center line-clamp-1">
                    {cat.name.split(' ')[0]}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Date Input */}
        <div className="flex flex-col gap-1.5">
          <label className="font-label-caps text-label-caps text-on-surface-variant uppercase font-semibold">
            Tanggal
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-4 material-symbols-outlined text-on-surface-variant">
              calendar_today
            </span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-xl border border-border-subtle bg-surface-bright font-body-lg text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full h-14 bg-primary text-on-primary font-headline-md text-headline-md font-bold rounded-xl shadow-md hover:bg-primary-container transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-2xl">check_circle</span>
            Simpan Transaksi
          </motion.button>
        </div>

      </form>
    </motion.div>
  )
}

export default TransactionForm