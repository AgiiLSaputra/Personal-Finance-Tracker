import { motion } from 'framer-motion'

function Sidebar({ activeTab, onTabChange }) {
  const navItems = [
    { id: 'beranda', icon: 'home', label: 'Beranda' },
    { id: 'analitik', icon: 'insights', label: 'Analitik' },
    { id: 'transaksi', icon: 'receipt_long', label: 'Transaksi' },
    { id: 'profil', icon: 'person', label: 'Profil' },
  ]

  return (
    <>
      {/* Mobile Top Navbar */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="md:hidden flex justify-between items-center w-full px-container-margin py-stack-sm h-16 bg-white/90 backdrop-blur-md border-b border-outline-variant sticky top-0 z-40 shadow-sm"
      >
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onTabChange('beranda')}>
          <span className="material-symbols-outlined text-primary text-2xl" data-weight="fill">
            account_balance_wallet
          </span>
          <span className="font-headline-md text-headline-md font-bold text-primary">
            FinTrack
          </span>
        </div>
      </motion.div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-border-subtle bg-white h-screen fixed top-0 left-0 px-4 py-6 z-40">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 mb-8 px-2 cursor-pointer"
          onClick={() => onTabChange('beranda')}
        >
          <span className="material-symbols-outlined text-primary text-[28px]" data-weight="fill">
            account_balance_wallet
          </span>
          <h1 className="font-headline-md text-headline-md font-bold text-primary">FinTrack</h1>
        </motion.div>

        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id 
                  ? 'bg-primary-container text-on-primary-container shadow-sm' 
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined" data-weight={activeTab === item.id ? 'fill' : undefined}>
                {item.icon}
              </span>
              <span className="font-body-lg text-body-lg font-medium">{item.label}</span>
            </motion.button>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar