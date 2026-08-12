import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Dashboard from './components/Dashboard'
import TransactionForm from './components/TransactionForm'
import TransactionHistory from './components/TransactionHistory'
import Analytics from './components/Analytics'
import DeleteModal from './components/DeleteModal'
import Sidebar from './components/Sidebar'

function App() {
  const [transactions, setTransactions] = useState([])
  const [selectedMonth, setSelectedMonth] = useState(new Date())
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [transactionToDelete, setTransactionToDelete] = useState(null)
  const [activeTab, setActiveTab] = useState('beranda')
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const savedTransactions = localStorage.getItem('fintrack_transactions')
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions))
    }
    const savedDarkMode = localStorage.getItem('fintrack_darkMode')
    if (savedDarkMode === 'true') {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('fintrack_transactions', JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem('fintrack_darkMode', darkMode.toString())
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    setTransactions([newTransaction, ...transactions])
    setActiveTab('beranda')
  }

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
    setShowDeleteModal(false)
    setTransactionToDelete(null)
  }

  const handleDeleteClick = (transaction) => {
    setTransactionToDelete(transaction)
    setShowDeleteModal(true)
  }

  const calculateBalance = () => {
    return transactions.reduce((acc, t) => {
      return t.type === 'income' ? acc + t.amount : acc - t.amount
    }, 0)
  }

  const getFilteredTransactions = () => {
    return transactions.filter(t => {
      const tDate = new Date(t.date)
      return tDate.getMonth() === selectedMonth.getMonth() &&
        tDate.getFullYear() === selectedMonth.getFullYear()
    })
  }

  const calculateSummary = () => {
    const filtered = getFilteredTransactions()
    const income = filtered.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
    const expense = filtered.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
    return { income, expense }
  }

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  }

  return (
    <div className={`bg-surface-bg text-on-surface min-h-screen font-body-lg ${darkMode ? 'dark' : ''}`}>
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="md:ml-64 min-h-screen">
        <AnimatePresence mode="wait">
          {activeTab === 'beranda' && (
            <motion.div
              key="beranda"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={{ duration: 0.3 }}
            >
              <Dashboard
                balance={calculateBalance()}
                summary={calculateSummary()}
                onAddClick={() => setActiveTab('transaksi')}
              />
              <main className="px-container-margin pb-24 md:pb-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6 max-w-5xl mx-auto">
                  <div className="md:col-span-8">
                    <TransactionHistory
                      transactions={getFilteredTransactions()}
                      onDeleteClick={handleDeleteClick}
                    />
                  </div>
                  <div className="hidden lg:flex md:col-span-4">
                    <div className="bg-white border border-border-subtle rounded-2xl p-6 sticky top-24 w-full shadow-sm">
                      <TransactionForm
                        onSubmit={addTransaction}
                        inline={true}
                      />
                    </div>
                  </div>
                </div>
              </main>
            </motion.div>
          )}

          {activeTab === 'analitik' && (
            <motion.main
              key="analitik"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={{ duration: 0.3 }}
              className="px-container-margin pb-24 md:pb-8 pt-4 md:pt-8"
            >
              <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-4">
                  <Analytics
                    transactions={getFilteredTransactions()}
                    selectedMonth={selectedMonth}
                    onMonthChange={setSelectedMonth}
                    summary={calculateSummary()}
                  />
                </div>
                <div className="md:col-span-8">
                  <TransactionHistory
                    transactions={getFilteredTransactions()}
                    onDeleteClick={handleDeleteClick}
                  />
                </div>
              </div>
            </motion.main>
          )}

          {activeTab === 'transaksi' && (
            <motion.main
              key="transaksi"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={{ duration: 0.3 }}
              className="px-container-margin pb-24 md:pb-8 pt-4 md:pt-8"
            >
              <div className="max-w-2xl mx-auto">
                <div className="hidden md:block mb-6">
                  <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Catat Transaksi Baru</h2>
                  <p className="text-on-surface-variant font-body-lg text-body-lg">Masukkan detail transaksi Anda di bawah ini.</p>
                </div>
                <TransactionForm
                  onSubmit={addTransaction}
                  inline={false}
                  onClose={() => setActiveTab('beranda')}
                />
              </div>
            </motion.main>
          )}

          {activeTab === 'profil' && (
            <motion.main
              key="profil"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={{ duration: 0.3 }}
              className="px-container-margin pb-24 md:pb-8 pt-4 md:pt-8"
            >
              <div className="max-w-4xl mx-auto flex flex-col gap-6">
                <section className="bg-white border border-border-subtle rounded-2xl p-5 flex items-center gap-4 shadow-sm">
                  <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-on-primary text-3xl">person</span>
                  </div>
                  <div className="flex flex-col">
                    <h1 className="font-headline-md text-headline-md text-on-surface">Pengguna FinTrack</h1>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Pengguna lokal</p>
                  </div>
                </section>

                <section className="bg-white border border-border-subtle rounded-2xl flex flex-col overflow-hidden shadow-sm">
                  <h2 className="font-label-caps text-label-caps text-outline px-5 pt-4 pb-2 uppercase tracking-wider font-semibold">Preferensi</h2>
                  <div className="flex items-center justify-between p-5 border-t border-border-subtle hover:bg-surface-container-low transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-outline text-2xl">dark_mode</span>
                      <span className="font-body-lg text-body-lg text-on-surface font-semibold">Mode Gelap</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={darkMode}
                        onChange={() => setDarkMode(!darkMode)}
                      />
                      <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container"></div>
                    </label>
                  </div>
                </section>
              </div>
            </motion.main>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Action Button for Mobile */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setActiveTab('transaksi')}
        className="lg:hidden fixed bottom-20 right-5 w-14 h-14 bg-primary text-on-primary rounded-full shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40"
        aria-label="Tambah Transaksi"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </motion.button>

      {/* Mobile Bottom Navigation Bar */}
      <motion.nav 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 bg-white/95 backdrop-blur-md border-t border-outline-variant shadow-lg"
      >
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('beranda')}
          className={`flex flex-col items-center justify-center transition-all group ${
            activeTab === 'beranda'
              ? 'bg-primary-container text-on-primary-container rounded-xl px-3 py-1 shadow-sm'
              : 'text-on-surface-variant p-2 hover:bg-surface-container-highest'
          }`}
        >
          <span
            className="material-symbols-outlined text-2xl"
            data-weight={activeTab === 'beranda' ? 'fill' : 'none'}
          >
            home
          </span>
          <span className="font-label-caps text-label-caps mt-0.5">Beranda</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('analitik')}
          className={`flex flex-col items-center justify-center transition-all group ${
            activeTab === 'analitik'
              ? 'bg-primary-container text-on-primary-container rounded-xl px-3 py-1 shadow-sm'
              : 'text-on-surface-variant p-2 hover:bg-surface-container-highest'
          }`}
        >
          <span
            className="material-symbols-outlined text-2xl"
            data-weight={activeTab === 'analitik' ? 'fill' : 'none'}
          >
            insights
          </span>
          <span className="font-label-caps text-label-caps mt-0.5">Analitik</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('transaksi')}
          className={`flex flex-col items-center justify-center transition-all group ${
            activeTab === 'transaksi'
              ? 'bg-primary-container text-on-primary-container rounded-xl px-3 py-1 shadow-sm'
              : 'text-on-surface-variant p-2 hover:bg-surface-container-highest'
          }`}
        >
          <span
            className="material-symbols-outlined text-2xl"
            data-weight={activeTab === 'transaksi' ? 'fill' : 'none'}
          >
            receipt_long
          </span>
          <span className="font-label-caps text-label-caps mt-0.5">Transaksi</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('profil')}
          className={`flex flex-col items-center justify-center transition-all group ${
            activeTab === 'profil'
              ? 'bg-primary-container text-on-primary-container rounded-xl px-3 py-1 shadow-sm'
              : 'text-on-surface-variant p-2 hover:bg-surface-container-highest'
          }`}
        >
          <span
            className="material-symbols-outlined text-2xl"
            data-weight={activeTab === 'profil' ? 'fill' : 'none'}
          >
            person
          </span>
          <span className="font-label-caps text-label-caps mt-0.5">Profil</span>
        </motion.button>
      </motion.nav>

      {showDeleteModal && (
        <DeleteModal
          transaction={transactionToDelete}
          onConfirm={() => deleteTransaction(transactionToDelete.id)}
          onCancel={() => {
            setShowDeleteModal(false)
            setTransactionToDelete(null)
          }}
        />
      )}
    </div>
  )
}

export default App