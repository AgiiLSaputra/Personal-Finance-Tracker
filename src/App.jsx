import { useState, useEffect } from 'react'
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

  return (
    <div className={`bg-surface-bg dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface min-h-screen font-body-lg ${darkMode ? 'dark' : ''}`}>
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="md:ml-64 min-h-screen">
        {activeTab === 'beranda' && (
          <>
            <Dashboard
              balance={calculateBalance()}
              summary={calculateSummary()}
              onAddClick={() => setActiveTab('transaksi')}
            />
            <main className="px-container-margin pb-24 md:pb-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mt-gutter max-w-5xl mx-auto">
                <div className="md:col-span-8">
                  <TransactionHistory
                    transactions={getFilteredTransactions()}
                    onDeleteClick={handleDeleteClick}
                  />
                </div>
                <div className="hidden lg:flex md:col-span-4">
                  <div className="bg-surface-container-lowest dark:bg-surface-container border border-border-subtle dark:border-outline-variant rounded-xl p-stack-md sticky top-24 w-full">
                    <TransactionForm
                      onSubmit={addTransaction}
                      inline={true}
                    />
                  </div>
                </div>
              </div>
            </main>
          </>
        )}

        {activeTab === 'analitik' && (
          <main className="px-container-margin pb-24 md:pb-8 pt-stack-md">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter">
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
          </main>
        )}

        {activeTab === 'transaksi' && (
          <main className="px-container-margin pb-24 md:pb-8 pt-stack-md">
            <div className="max-w-2xl mx-auto">
              <div className="hidden md:block mb-gutter">
                <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-on-background mb-stack-sm">Catat Transaksi Baru</h2>
                <p className="text-on-surface-variant dark:text-outline font-body-lg text-body-lg">Masukkan detail transaksi Anda di bawah ini.</p>
              </div>
              <TransactionForm
                onSubmit={addTransaction}
                inline={false}
                onClose={() => setActiveTab('beranda')}
              />
            </div>
          </main>
        )}

        {activeTab === 'profil' && (
          <main className="px-container-margin pb-24 md:pb-8 pt-stack-md">
            <div className="max-w-4xl mx-auto flex flex-col gap-stack-lg">
              <section className="bg-surface-container-lowest dark:bg-surface-container border border-border-subtle dark:border-outline-variant rounded-xl p-stack-md flex items-center gap-stack-md">
                <div className="w-16 h-16 rounded-full bg-primary-container dark:bg-primary-fixed-dim flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-primary dark:text-on-primary-fixed text-3xl">person</span>
                </div>
                <div className="flex flex-col">
                  <h1 className="font-headline-md text-headline-md text-on-background dark:text-on-background">Pengguna FinTrack</h1>
                  <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-outline">Pengguna lokal</p>
                </div>
              </section>

              <section className="bg-surface-container-lowest dark:bg-surface-container border border-border-subtle dark:border-outline-variant rounded-xl flex flex-col overflow-hidden">
                <h2 className="font-label-caps text-label-caps text-outline dark:text-outline-variant px-stack-md pt-stack-md pb-2 uppercase tracking-wider">Preferensi</h2>
                <div className="flex items-center justify-between p-stack-md border-border-subtle dark:border-outline-variant hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-outline dark:text-outline-variant">dark_mode</span>
                    <span className="font-body-lg text-body-lg text-on-background dark:text-on-background">Mode Gelap</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={darkMode}
                      onChange={() => setDarkMode(!darkMode)}
                    />
                    <div className="w-11 h-6 bg-surface-variant dark:bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container dark:peer-checked:bg-primary-fixed-dim"></div>
                  </label>
                </div>
              </section>
            </div>
          </main>
        )}
      </div>

      <button
        onClick={() => setActiveTab('transaksi')}
        className="md:hidden fixed bottom-20 right-5 w-14 h-14 bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40"
      >
        <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>add</span>
      </button>

      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 bg-surface-container-lowest dark:bg-inverse-surface border-t border-outline-variant dark:border-outline">
        <button
          onClick={() => setActiveTab('beranda')}
          className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 transition-all ${activeTab === 'beranda' ? 'bg-primary-container dark:bg-primary-fixed-dim text-on-primary-container dark:text-on-primary-fixed' : 'text-on-surface-variant dark:text-outline'}`}
        >
          <span className="material-symbols-outlined" data-weight={activeTab === 'beranda' ? 'fill' : undefined}>home</span>
          <span className="font-label-caps text-label-caps mt-1">Beranda</span>
        </button>
        <button
          onClick={() => setActiveTab('analitik')}
          className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 transition-all ${activeTab === 'analitik' ? 'bg-primary-container dark:bg-primary-fixed-dim text-on-primary-container dark:text-on-primary-fixed' : 'text-on-surface-variant dark:text-outline'}`}
        >
          <span className="material-symbols-outlined" data-weight={activeTab === 'analitik' ? 'fill' : undefined}>insights</span>
          <span className="font-label-caps text-label-caps mt-1">Analitik</span>
        </button>
        <button
          onClick={() => setActiveTab('transaksi')}
          className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 transition-all ${activeTab === 'transaksi' ? 'bg-primary-container dark:bg-primary-fixed-dim text-on-primary-container dark:text-on-primary-fixed' : 'text-on-surface-variant dark:text-outline'}`}
        >
          <span className="material-symbols-outlined" data-weight={activeTab === 'transaksi' ? 'fill' : undefined}>receipt_long</span>
          <span className="font-label-caps text-label-caps mt-1">Transaksi</span>
        </button>
        <button
          onClick={() => setActiveTab('profil')}
          className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 transition-all ${activeTab === 'profil' ? 'bg-primary-container dark:bg-primary-fixed-dim text-on-primary-container dark:text-on-primary-fixed' : 'text-on-surface-variant dark:text-outline'}`}
        >
          <span className="material-symbols-outlined" data-weight={activeTab === 'profil' ? 'fill' : undefined}>person</span>
          <span className="font-label-caps text-label-caps mt-1">Profil</span>
        </button>
      </nav>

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