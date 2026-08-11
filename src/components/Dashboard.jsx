function Dashboard({ balance, summary }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="pt-stack-md md:pt-stack-lg px-container-margin max-w-5xl mx-auto">
      <div className="bg-primary dark:bg-primary-fixed-dim rounded-xl p-stack-md md:p-gutter text-on-primary dark:text-on-primary-fixed flex flex-col gap-stack-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-on-primary dark:bg-surface opacity-10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-secondary dark:bg-secondary-fixed opacity-20 rounded-full blur-xl"></div>
        <h2 className="font-body-lg text-body-lg text-on-primary/80 dark:text-on-primary-fixed/80 z-10">Total Saldo</h2>
        <div className="font-display-balance text-display-balance z-10">{formatCurrency(balance)}</div>
        <p className="font-body-sm text-body-sm text-on-primary/70 dark:text-on-primary-fixed/70 z-10">Diperbarui saat ini</p>
      </div>

      <div className="grid grid-cols-2 gap-gutter mt-gutter">
        <div className="bg-surface-container-lowest dark:bg-surface-container border border-border-subtle dark:border-outline-variant rounded-xl p-stack-md flex flex-col gap-stack-sm hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors">
          <div className="flex items-center gap-stack-sm">
            <div className="w-8 h-8 rounded-full bg-income-green/10 dark:bg-income-green/20 flex items-center justify-center text-income-green">
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_downward</span>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline">Pemasukan</span>
          </div>
          <div className="font-headline-md text-headline-md text-on-surface dark:text-on-surface">{formatCurrency(summary.income)}</div>
        </div>

        <div className="bg-surface-container-lowest dark:bg-surface-container border border-border-subtle dark:border-outline-variant rounded-xl p-stack-md flex flex-col gap-stack-sm hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors">
          <div className="flex items-center gap-stack-sm">
            <div className="w-8 h-8 rounded-full bg-expense-red/10 dark:bg-expense-red/20 flex items-center justify-center text-expense-red">
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_upward</span>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline">Pengeluaran</span>
          </div>
          <div className="font-headline-md text-headline-md text-on-surface dark:text-on-surface">{formatCurrency(summary.expense)}</div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard