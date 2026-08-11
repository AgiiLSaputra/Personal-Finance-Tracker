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
    }).format(amount)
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
    <div className="w-full flex flex-col gap-stack-md">
      <section className="bg-surface-container-lowest dark:bg-surface-container border border-border-subtle dark:border-outline-variant rounded-xl p-stack-md flex flex-col gap-stack-sm">
        <div className="flex justify-between items-center mb-2">
          <button 
            onClick={() => changeMonth(-1)}
            className="p-1 rounded-lg hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-outline dark:text-outline-variant">chevron_left</span>
          </button>
          <h2 className="font-headline-md text-headline-md text-on-surface dark:text-on-background font-bold">{formatMonthYear(selectedMonth)}</h2>
          <button 
            onClick={() => changeMonth(1)}
            className="p-1 rounded-lg hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-outline dark:text-outline-variant">chevron_right</span>
          </button>
        </div>
        <div className="flex justify-between items-end">
          <div>
            <p className="font-body-sm text-body-sm text-outline dark:text-outline-variant mb-1">Total Pengeluaran</p>
            <p className="font-headline-lg-mobile text-headline-lg-mobile text-expense-red md:font-headline-lg md:text-headline-lg font-bold">{formatCurrency(summary.expense)}</p>
          </div>
          <div className="text-right">
            <p className="font-body-sm text-body-sm text-outline dark:text-outline-variant mb-1">Pemasukan</p>
            <p className="font-body-lg text-body-lg text-income-green font-semibold">{formatCurrency(summary.income)}</p>
          </div>
        </div>
      </section>

      {expenseTransactions.length > 0 && sortedCategories.length > 0 && (
        <section className="bg-surface-container-lowest dark:bg-surface-container border border-border-subtle dark:border-outline-variant rounded-xl p-stack-md flex flex-col items-center justify-center gap-stack-md">
          <h3 className="font-headline-md text-headline-md self-start w-full border-b border-border-subtle dark:border-outline-variant pb-2 mb-2 text-on-surface dark:text-on-background">Visualisasi</h3>
          
          <div className="w-48 h-48 relative">
            <Doughnut data={chartData} options={chartOptions} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-body-sm text-body-sm text-outline dark:text-outline-variant">Total</span>
              <span className="font-body-lg text-body-lg text-on-surface dark:text-on-background font-bold">
                {formatCurrency(totalExpense)}
              </span>
            </div>
          </div>

          <div className="w-full flex flex-col gap-2 mt-2">
            {sortedCategories.map(([cat, amount]) => {
              const percentage = ((amount / totalExpense) * 100).toFixed(1)
              return (
                <div key={cat} className="flex justify-between items-center font-body-sm text-body-sm">
                  <div className="flex items-center gap-2">
                    <span 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: CATEGORY_COLORS[cat] || '#6B7280' }}
                    ></span>
                    <span className="text-on-surface dark:text-on-background">{CATEGORY_NAMES[cat] || cat} ({percentage}%)</span>
                  </div>
                  <span className="text-on-surface-variant dark:text-outline">{formatCurrency(amount)}</span>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

export default Analytics