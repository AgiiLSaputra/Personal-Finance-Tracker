import { useState } from 'react'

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
    }
  }

  if (inline) {
    return (
      <form onSubmit={handleSubmit} className="flex flex-col gap-stack-sm">
        <h3 className="font-headline-md text-headline-md text-on-surface dark:text-on-background mb-stack-sm">Tambah Cepat</h3>
        
        <div className="flex rounded-lg bg-surface-container dark:bg-surface-container-high p-1">
          <button 
            type="button"
            onClick={() => setType('expense')}
            className={`flex-1 py-2 text-center rounded-md ${type === 'expense' ? 'bg-surface-container-lowest dark:bg-surface text-on-surface dark:text-on-surface' : 'text-on-surface-variant dark:text-outline'} font-label-caps text-label-caps transition-all`}
          >
            Pengeluaran
          </button>
          <button 
            type="button"
            onClick={() => setType('income')}
            className={`flex-1 py-2 text-center rounded-md ${type === 'income' ? 'bg-surface-container-lowest dark:bg-surface text-on-surface dark:text-on-surface' : 'text-on-surface-variant dark:text-outline'} font-label-caps text-label-caps transition-all`}
          >
            Pemasukan
          </button>
        </div>

        <div>
          <label className="block font-body-sm text-body-sm text-on-surface-variant dark:text-outline mb-1">Nominal</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-body-lg text-on-surface-variant dark:text-outline">Rp</span>
            <input 
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-border-subtle dark:border-outline-variant bg-surface-bright dark:bg-surface-container text-on-surface dark:text-on-background font-body-lg focus:ring-2 focus:ring-primary dark:focus:ring-primary-fixed-dim focus:border-primary dark:focus:border-primary-fixed-dim transition-all"
              placeholder="0"
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
        </div>

        <div>
          <label className="block font-body-sm text-body-sm text-on-surface-variant dark:text-outline mb-1">Kategori</label>
          <select 
            className="w-full px-4 py-3 rounded-lg border border-border-subtle dark:border-outline-variant bg-surface-bright dark:bg-surface-container text-on-surface dark:text-on-background font-body-lg focus:ring-2 focus:ring-primary dark:focus:ring-primary-fixed-dim focus:border-primary dark:focus:border-primary-fixed-dim transition-all appearance-none"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Pilih Kategori</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <button 
          type="submit"
          className="mt-stack-sm w-full bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container font-headline-md text-body-lg py-3 rounded-lg hover:bg-primary/90 dark:hover:bg-primary-fixed-dim transition-colors flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">add</span> Simpan Transaksi
        </button>
      </form>
    )
  }

  return (
    <div className="bg-surface-container-lowest dark:bg-surface-container border border-border-subtle dark:border-outline-variant rounded-xl p-stack-md shadow-sm">
      <div className="md:hidden flex justify-between items-center mb-stack-md border-b border-border-subtle dark:border-outline-variant pb-stack-sm">
        <button onClick={onClose} className="text-primary active:opacity-80 transition-opacity">
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <h1 className="font-headline-md text-headline-md text-primary dark:text-primary-fixed-dim">Tambah Transaksi</h1>
        <div className="w-6"></div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter">
        <div className="flex bg-surface-container-highest dark:bg-surface-container-high rounded-lg p-1 relative">
          <input 
            checked={type === 'expense'} 
            onChange={() => { setType('expense'); setCategory('') }}
            className="peer/expense hidden" 
            id="type-expense" 
            name="transaction_type" 
            type="radio" 
            value="expense"
          />
          <label 
            className="flex-1 text-center py-2 px-4 rounded-md font-body-lg text-body-lg cursor-pointer transition-colors peer-checked/expense:bg-surface-container-lowest dark:peer-checked/expense:bg-surface peer-checked/expense:text-expense-red peer-checked/expense:shadow-sm peer-checked/expense:font-semibold text-on-surface-variant dark:text-outline" 
            htmlFor="type-expense"
          >
            Pengeluaran
          </label>
          
          <input 
            checked={type === 'income'} 
            onChange={() => { setType('income'); setCategory('') }}
            className="peer/income hidden" 
            id="type-income" 
            name="transaction_type" 
            type="radio" 
            value="income"
          />
          <label 
            className="flex-1 text-center py-2 px-4 rounded-md font-body-lg text-body-lg cursor-pointer transition-colors peer-checked/income:bg-surface-container-lowest dark:peer-checked/income:bg-surface peer-checked/income:text-income-green peer-checked/income:shadow-sm peer-checked/income:font-semibold text-on-surface-variant dark:text-outline" 
            htmlFor="type-income"
          >
            Pemasukan
          </label>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-outline uppercase" htmlFor="amount">Jumlah (IDR)</label>
          <div className="relative flex items-center">
            <span className="absolute left-4 font-headline-md text-headline-md text-on-surface-variant dark:text-outline">Rp</span>
            <input 
              className="w-full h-14 pl-12 pr-4 rounded-lg border border-border-subtle dark:border-outline-variant bg-surface-container-lowest dark:bg-surface-dim focus:border-primary-container dark:focus:border-primary-fixed-dim focus:ring-1 focus:ring-primary-container dark:focus:ring-primary-fixed-dim font-display-balance text-display-balance text-on-surface dark:text-on-background outline-none transition-all placeholder:text-outline-variant dark:placeholder:text-outline" 
              id="amount" 
              name="amount" 
              placeholder="0" 
              required 
              type="number" 
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-outline uppercase">Kategori</label>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-stack-sm">
            {categories.map((cat) => (
              <label key={cat.id} className="cursor-pointer">
                <input 
                  checked={category === cat.id}
                  onChange={() => setCategory(cat.id)}
                  className="peer hidden" 
                  name="category" 
                  type="radio" 
                  value={cat.id}
                />
                <div className="flex flex-col items-center justify-center p-3 rounded-lg border border-border-subtle dark:border-outline-variant bg-surface-container-lowest dark:bg-surface-dim peer-checked:border-primary-container dark:peer-checked:border-primary-fixed-dim peer-checked:bg-surface-container-low dark:peer-checked:bg-surface-container-high peer-checked:text-primary dark:peer-checked:text-primary-fixed-dim transition-all gap-1 h-20">
                  <span className="material-symbols-outlined text-[24px]">{cat.icon}</span>
                  <span className="font-body-sm text-body-sm text-center">{cat.name}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant dark:text-outline uppercase" htmlFor="date">Tanggal</label>
          <div className="relative flex items-center">
            <span className="absolute left-4 material-symbols-outlined text-on-surface-variant dark:text-outline">calendar_today</span>
            <input 
              className="w-full h-12 pl-12 pr-4 rounded-lg border border-border-subtle dark:border-outline-variant bg-surface-container-lowest dark:bg-surface-dim focus:border-primary-container dark:focus:border-primary-fixed-dim focus:ring-1 focus:ring-primary-container dark:focus:ring-primary-fixed-dim font-body-lg text-body-lg text-on-surface dark:text-on-background outline-none transition-all" 
              id="date" 
              name="date" 
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-stack-sm">
          <button 
            type="submit" 
            className="w-full h-14 bg-primary-container dark:bg-primary-fixed-dim text-on-primary dark:text-on-primary-fixed font-headline-md text-headline-md rounded-xl shadow-sm hover:bg-primary dark:hover:bg-primary-container transition-colors active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">check_circle</span>
            Simpan Transaksi
          </button>
        </div>
      </form>
    </div>
  )
}

export default TransactionForm