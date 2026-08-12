import { motion } from 'framer-motion'

function Dashboard({ balance, summary }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('Rp', 'Rp ')
  }

  return (
    <div className="pt-4 md:pt-8 px-container-margin max-w-5xl mx-auto">
      {/* Total Balance Card with Animation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-primary rounded-2xl p-6 text-on-primary flex flex-col gap-2 relative overflow-hidden shadow-md"
      >
        {/* Decorative Background Circles */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white opacity-10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-secondary-container opacity-20 rounded-full blur-xl pointer-events-none"></div>

        <h2 className="font-body-lg text-body-lg text-white/80 z-10 font-medium">
          Total Saldo
        </h2>
        <motion.div 
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-display-balance text-display-balance z-10 text-white tracking-tight"
        >
          {formatCurrency(balance)}
        </motion.div>
        <p className="font-body-sm text-body-sm text-white/70 mt-1 z-10 flex items-center gap-1">
          <span className="material-symbols-outlined text-sm">schedule</span>
          Diperbarui baru saja
        </p>
      </motion.div>

      {/* Summary Cards Bento Grid */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        {/* Pemasukan Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white border border-border-subtle rounded-xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-income-green/10 flex items-center justify-center text-income-green shrink-0">
              <span className="material-symbols-outlined text-lg" data-weight="fill">
                arrow_downward
              </span>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant font-medium">
              Pemasukan
            </span>
          </div>
          <div className="font-headline-md text-headline-md text-on-surface font-bold truncate">
            {formatCurrency(summary.income)}
          </div>
        </motion.div>

        {/* Pengeluaran Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white border border-border-subtle rounded-xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-expense-red/10 flex items-center justify-center text-expense-red shrink-0">
              <span className="material-symbols-outlined text-lg" data-weight="fill">
                arrow_upward
              </span>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant font-medium">
              Pengeluaran
            </span>
          </div>
          <div className="font-headline-md text-headline-md text-on-surface font-bold truncate">
            {formatCurrency(summary.expense)}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard