import { motion, AnimatePresence } from 'framer-motion'

function DeleteModal({ transaction: _transaction, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-on-surface/30 backdrop-blur-[2px]"
        onClick={onCancel}
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ duration: 0.2, type: "spring" }}
          className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl border border-border-subtle flex flex-col gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1, type: "spring" }}
            className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center mx-auto mb-1"
          >
            <span className="material-symbols-outlined text-2xl">warning</span>
          </motion.div>

          <div className="text-center">
            <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
              Hapus Transaksi?
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 leading-relaxed">
              Apakah Anda yakin ingin menghapus transaksi ini? Tindakan ini tidak dapat dibatalkan.
            </p>
          </div>

          <div className="flex justify-end gap-3 mt-3 w-full">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 rounded-xl font-body-lg text-body-lg font-semibold text-on-surface-variant hover:bg-surface-container-low transition-colors border border-border-subtle"
            >
              Batal
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onConfirm}
              className="flex-1 px-4 py-2.5 rounded-xl font-body-lg text-body-lg font-semibold bg-expense-red text-white hover:bg-red-600 transition-colors shadow-sm"
            >
              Hapus
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default DeleteModal