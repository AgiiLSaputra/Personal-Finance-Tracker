import { motion, AnimatePresence } from 'framer-motion'

const CATEGORY_ICONS = {
  makan: 'restaurant',
  transport: 'directions_bus',
  hiburan: 'movie',
  pendidikan: 'school',
  pulsa: 'wifi',
  kos: 'home',
  belanja: 'shopping_bag',
  kesehatan: 'local_hospital',
  lainnya: 'more_horiz',
  saku: 'savings',
  gaji: 'payments',
  beasiswa: 'school'
}

const CATEGORY_NAMES = {
  makan: 'Makanan',
  transport: 'Transportasi',
  hiburan: 'Hiburan',
  pendidikan: 'Pendidikan',
  pulsa: 'Pulsa/Kuota',
  kos: 'Kos/Tempat Tinggal',
  belanja: 'Belanja/Jajan',
  kesehatan: 'Kesehatan',
  lainnya: 'Lainnya',
  saku: 'Uang Saku',
  gaji: 'Gaji/Freelance',
  beasiswa: 'Beasiswa'
}

function TransactionHistory({ transactions, onDeleteClick }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('Rp', 'Rp ')
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
    return `${date.getDate()} ${months[date.getMonth()]}`
  }

  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)

  return (
    <div className="flex flex-col gap-4 mb-20 md:mb-0">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
            Riwayat Terakhir
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            5 transaksi terbaru Anda
          </p>
        </div>
      </div>
      
      {sortedTransactions.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white border border-border-subtle rounded-2xl shadow-sm overflow-hidden flex flex-col"
        >
          <div className="p-8 flex flex-col items-center justify-center text-center gap-3 bg-surface-bg/50">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-outline">
              <span className="material-symbols-outlined text-3xl">
                receipt_long
              </span>
            </div>
            <p className="font-headline-md text-headline-md text-on-surface font-semibold">
              Belum Ada Transaksi
            </p>
            <p className="font-body-sm text-body-sm text-outline max-w-xs">
              Mulai catat pemasukan dan pengeluaran Anda untuk melihat riwayat di sini.
            </p>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white border border-border-subtle rounded-2xl shadow-sm overflow-hidden flex flex-col divide-y divide-border-subtle/70"
        >
          <AnimatePresence mode="popLayout">
            {sortedTransactions.map((t, index) => {
              const isIncome = t.type === 'income'
              return (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="p-4 md:px-5 flex items-center justify-between hover:bg-surface-container-low/70 transition-all group"
                >
                  {/* Left side: Icon & Transaction Info */}
                  <div className="flex items-center gap-3.5 min-w-0 flex-1 pr-3">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform ${
                        isIncome
                          ? 'bg-emerald-50 text-income-green border border-emerald-100'
                          : 'bg-rose-50 text-expense-red border border-rose-100'
                      }`}
                    >
                      <span className="material-symbols-outlined text-2xl" data-weight="fill">
                        {CATEGORY_ICONS[t.category] || (isIncome ? 'payments' : 'restaurant')}
                      </span>
                    </motion.div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="font-body-lg text-body-lg text-on-surface font-semibold truncate group-hover:text-primary transition-colors">
                          {CATEGORY_NAMES[t.category] || t.category}
                        </p>
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0 ${
                            isIncome
                              ? 'bg-emerald-100/80 text-emerald-800'
                              : 'bg-rose-100/80 text-rose-800'
                          }`}
                        >
                          {CATEGORY_NAMES[t.category] || t.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-body-sm font-body-sm text-outline">
                        <span className="shrink-0">{formatDate(t.date)}</span>
                        <span className="text-gray-300">•</span>
                        <span className="truncate">{t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right side: Amount & Delete button */}
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <span
                        className={`font-headline-md text-headline-md font-bold block whitespace-nowrap tracking-tight ${
                          isIncome ? 'text-income-green' : 'text-expense-red'
                        }`}
                      >
                        {isIncome ? '+' : '-'}{formatCurrency(t.amount)}
                      </span>
                      <span className="text-[11px] font-label-caps text-outline block">
                        {isIncome ? 'Pemasukan' : 'Pengeluaran'}
                      </span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => onDeleteClick(t)}
                      className="text-error opacity-70 group-hover:opacity-100 transition-all p-2 rounded-xl hover:bg-rose-100/80 text-rose-600 active:scale-95"
                      title="Hapus Transaksi"
                    >
                      <span className="material-symbols-outlined text-xl">delete</span>
                    </motion.button>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}

export default TransactionHistory