function DeleteModal({ transaction: _transaction, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-on-surface/20 dark:bg-inverse-surface/40 backdrop-blur-[2px]">
      <div className="bg-surface-container-lowest dark:bg-surface-container rounded-xl p-stack-md w-full max-w-sm shadow-xl border border-border-subtle dark:border-outline-variant flex flex-col gap-stack-sm transform transition-all">
        <h3 className="font-headline-md text-headline-md text-on-surface dark:text-on-background font-bold">Hapus Transaksi?</h3>
        <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-outline">Apakah Anda yakin ingin menghapus transaksi ini? Tindakan ini tidak dapat dibatalkan.</p>
        <div className="flex justify-end gap-stack-sm mt-2">
          <button 
            onClick={onCancel}
            className="px-4 py-2 rounded-lg font-body-lg text-body-lg font-semibold text-primary dark:text-primary-fixed-dim hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors"
          >
            Batal
          </button>
          <button 
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg font-body-lg text-body-lg font-semibold bg-expense-red text-on-primary hover:bg-red-600 dark:hover:bg-red-700 transition-colors"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteModal