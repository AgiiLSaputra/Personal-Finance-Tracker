function Sidebar({ activeTab, onTabChange }) {
  const navItems = [
    { id: 'beranda', icon: 'home', label: 'Beranda' },
    { id: 'analitik', icon: 'insights', label: 'Analitik' },
    { id: 'transaksi', icon: 'receipt_long', label: 'Transaksi' },
    { id: 'profil', icon: 'person', label: 'Profil' },
  ]

  return (
    <>
      <div className="md:hidden flex justify-between items-center w-full px-container-margin py-stack-sm h-16 bg-surface-container-lowest dark:bg-surface border-b border-outline-variant dark:border-outline sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim" data-weight="fill">account_balance_wallet</span>
          <span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed-dim">FinTrack</span>
        </div>
      </div>

      <aside className="hidden md:flex flex-col w-64 border-r border-border-subtle dark:border-outline-variant bg-surface-container-lowest dark:bg-surface h-screen fixed top-0 left-0 px-4 py-6 z-40">
        <div className="flex items-center gap-2 mb-8 px-2">
          <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim text-[28px]" data-weight="fill">account_balance_wallet</span>
          <h1 className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed-dim">FinTrack</h1>
        </div>
        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant dark:text-outline hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors ${activeTab === item.id ? 'bg-primary-container dark:bg-primary-fixed-dim text-on-primary-container dark:text-on-primary-fixed' : ''}`}
            >
              <span className="material-symbols-outlined" data-weight={activeTab === item.id ? 'fill' : undefined}>
                {item.icon}
              </span>
              <span className="font-body-lg text-body-lg">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar