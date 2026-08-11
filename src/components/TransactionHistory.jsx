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
    }).format(amount)
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
    return `${date.getDate()} ${months[date.getMonth()]}`
  }

  const getCategoryColor = (category, type) => {
    const colors = {
      makan: 'bg-error-container text-expense-red dark:bg-error-container/30 dark:text-expense-red',
      transport: 'bg-surface-container-high text-blue-500 dark:bg-surface-container-high/50 dark:text-blue-400',
      hiburan: 'bg-surface-container-high text-purple-500 dark:bg-surface-container-high/50 dark:text-purple-400',
      pendidikan: 'bg-surface-container-high text-indigo-500 dark:bg-surface-container-high/50 dark:text-indigo-400',
      pulsa: 'bg-surface-container-high text-cyan-500 dark:bg-surface-container-high/50 dark:text-cyan-400',
      kos: 'bg-surface-container-high text-amber-500 dark:bg-surface-container-high/50 dark:text-amber-400',
      belanja: 'bg-surface-container-high text-pink-500 dark:bg-surface-container-high/50 dark:text-pink-400',
      kesehatan: 'bg-surface-container-high text-emerald-500 dark:bg-surface-container-high/50 dark:text-emerald-400',
      lainnya: 'bg-surface-container-high text-outline dark:bg-surface-container-high/50 dark:text-outline-variant',
      saku: 'bg-surface-container-high text-income-green dark:bg-surface-container-high/50 dark:text-income-green',
      gaji: 'bg-surface-container-high text-income-green dark:bg-surface-container-high/50 dark:text-income-green',
      beasiswa: 'bg-surface-container-high text-income-green dark:bg-surface-container-high/50 dark:text-income-green'
    }
    return colors[category] || (type === 'income' ? 'bg-surface-container-high text-income-green dark:bg-surface-container-high/50 dark:text-income-green' : 'bg-error-container text-expense-red dark:bg-error-container/30 dark:text-expense-red')
  }

  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <div className="flex flex-col gap-gutter mb-20 md:mb-0">
      <h3 className="font-headline-md text-headline-md text-on-surface dark:text-on-background">Riwayat Transaksi</h3>
      
      {sortedTransactions.length === 0 ? (
        <div className="bg-surface-container-lowest dark:bg-surface-container border border-border-subtle dark:border-outline-variant rounded-xl overflow-hidden flex flex-col">
          <div className="p-stack-lg flex flex-col items-center justify-center text-center gap-stack-sm bg-surface-bg/50 dark:bg-surface-dim/30">
            <span className="material-symbols-outlined text-outline text-4xl">receipt_long</span>
            <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-outline">Belum ada transaksi</p>
            <p className="font-body-sm text-body-sm text-outline dark:text-outline-variant max-w-xs">Mulai catat pemasukan dan pengeluaran Anda untuk melihat riwayat di sini.</p>
          </div>
        </div>
      ) : (
        <div className="bg-surface-container-lowest dark:bg-surface-container border border-border-subtle dark:border-outline-variant rounded-xl overflow-hidden flex flex-col divide-y divide-border-subtle dark:divide-outline-variant">
          {sortedTransactions.map((t) => (
            <div key={t.id} className="p-stack-sm flex justify-between items-center group hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors relative overflow-hidden">
              <div className="flex items-center gap-stack-sm">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getCategoryColor(t.category, t.type)}`}>
                  <span className="material-symbols-outlined">{CATEGORY_ICONS[t.category] || 'receipt'}</span>
                </div>
                <div>
                  <p className="font-body-lg text-body-lg text-on-surface dark:text-on-background font-semibold">{CATEGORY_NAMES[t.category] || t.category}</p>
                  <p className="font-body-sm text-body-sm text-outline dark:text-outline-variant">{formatDate(t.date)} • {t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-stack-md">
                <p className={`font-body-lg text-body-lg font-semibold ${t.type === 'income' ? 'text-income-green' : 'text-expense-red'}`}>
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                </p>
                <button 
                  className="text-error opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-error-container/30 dark:hover:bg-error-container/50 focus:opacity-100"
                  onClick={() => onDeleteClick(t)}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TransactionHistory