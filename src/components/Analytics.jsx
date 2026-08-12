import { motion } from 'framer-motion'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const CATEGORY_NAMES = {
  makan: 'Makanan',
  transport: 'Transportasi',
  hiburan: 'Hiburan',
  pendidikan: 'Pendidikan',
  pulsa: 'Pulsa/Kuota',
  kos: 'Kos/Tempat Tinggal',
  belanja: 'Belanja/Jajan',
  kesehatan: 'Kesehatan',
  lainnya: 'Lainnya'
}

const CATEGORY_COLORS = {
  makan: '#EF4444',
  transport: '#3B82F6',
  hiburan: '#A855F7',
  pendidikan: '#6366F1',
  pulsa: '#06B6D4',
  kos: '#F59E0B',
  belanja: '#EC4899',
  kesehatan: '#10B981',
  lainnya: '#6B7280'
}

function Analytics({ transactions, selectedMonth, onMonthChange, summary }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount).replace('Rp', 'Rp ')
  }

  const formatMonthYear = (date) => {
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
    return `${months[date.getMonth()]} ${date.getFullYear()}`
  }

  const changeMonth = (offset) => {
    const newDate = new Date(selectedMonth)
    newDate.setMonth(newDate.getMonth() + offset)
    onMonthChange(newDate)
  }

  const expenseTransactions = transactions.filter(t => t.type === 'expense')
  
  const categoryData = expenseTransactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount
    return acc
  }, {})

  const sortedCategories = Object.entries(categoryData)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  const chartData = {
    labels: sortedCategories.map(([cat]) => CATEGORY_NAMES[cat] || cat),
    datasets: [{
      data: sortedCategories.map(([, amount]) => amount),
      backgroundColor: sortedCategories.map(([cat]) => CATEGORY_COLORS[cat] || '#6B7280'),
      borderWidth: 2,
      borderColor: '#FFFFFF'
    }]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.parsed
            const total = context.dataset.data.reduce((a, b) => a + b, 0)
            const percentage = ((value / total) * 100).toFixed(1)
            return `${formatCurrency(value)} (${percentage}%)`
          }
        }
      }
    },
    cutout: '70%'
  }

  const totalExpense = sortedCategories.reduce((sum, [, amount]) => sum + amount, 0)

  return (
    <div className="w-full flex flex-col gap-5">
      {/* Month Selector & Totals */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white border border-border-subtle rounded-2xl p-5 flex flex-col gap-4 shadow-sm"
      >
        <div className="flex justify-between items-center pb-2 border-b border-border-subtle">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => changeMonth(-1)}
            className="p-1.5 rounded-lg hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-outline">chevron_left</span>
          </motion.button>
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
            {formatMonthYear(selectedMonth)}
          </h2>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => changeMonth(1)}
            className="p-1.5 rounded-lg hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-outline">chevron_right</span>
          </motion.button>
        </div>

        <div className="flex justify-between items-end pt-1">
          <div>
            <p className="font-body-sm text-body-sm text-outline mb-1 font-medium">
              Total Pengeluaran
            </p>
            <p className="font-headline-lg-mobile text-headline-lg-mobile text-expense-red font-bold">
              {formatCurrency(summary.expense)}
            </p>
          </div>
          <div className="text-right">
            <p className="font-body-sm text-body-sm text-outline mb-1 font-medium">
              Pemasukan
            </p>
            <p className="font-body-lg text-body-lg text-income-green font-bold">
              {formatCurrency(summary.income)}
            </p>
          </div>
        </div>
      </motion.section>

      {expenseTransactions.length > 0 && sortedCategories.length > 0 && (
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white border border-border-subtle rounded-2xl p-5 flex flex-col items-center justify-center gap-5 shadow-sm"
        >
          <h3 className="font-headline-md text-headline-md self-start w-full border-b border-border-subtle pb-3 font-bold text-on-surface">
            Visualisasi
          </h3>

          <div className="w-48 h-48 relative">
            <Doughnut data={chartData} options={chartOptions} />
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
            >
              <span className="font-body-sm text-body-sm text-outline font-medium">
                Total
              </span>
              <span className="font-body-lg text-body-lg text-on-surface font-bold">
                {formatCurrency(totalExpense)}
              </span>
            </motion.div>
          </div>

          {/* Breakdown List */}
          <div className="w-full flex flex-col gap-2.5 mt-2">
            {sortedCategories.map(([cat, amount], index) => {
              const percentage = ((amount / totalExpense) * 100).toFixed(1)
              return (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex justify-between items-center font-body-sm text-body-sm hover:bg-surface-container-low p-1.5 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: CATEGORY_COLORS[cat] || '#6B7280' }}
                    ></span>
                    <span className="text-on-surface font-medium truncate max-w-[160px]">
                      {CATEGORY_NAMES[cat] || cat} ({percentage}%)
                    </span>
                  </div>
                  <span className="text-on-surface-variant font-bold">
                    {formatCurrency(amount)}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </motion.section>
      )}
    </div>
  )
}

export default Analytics