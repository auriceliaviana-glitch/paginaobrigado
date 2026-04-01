/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 md:p-8">
      {/* Background Decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-100/50 rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl opacity-50" />
      </div>

      <main className="relative w-full max-w-3xl">
        {/* Success Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight uppercase">
            OBRIGADO POR SUA COMPRA
          </h1>
        </motion.div>

        {/* Order Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden mb-8"
        >
          <div className="p-8 md:p-12 text-center space-y-4">
            <p className="text-xl md:text-2xl font-medium text-slate-700">
              Verifique seu e-mail
            </p>
            <div className="h-px w-12 bg-slate-200 mx-auto" />
            <p className="text-xl md:text-2xl font-medium text-slate-700">
              Acesse a área de membros
            </p>
          </div>
        </motion.div>



        {/* Footer */}
        <footer className="mt-16 text-center text-slate-400 text-sm">
          <p>© 2026 Sua Empresa. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-4 mt-2">
            <a href="#" className="hover:text-slate-600 transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Suporte</a>
          </div>
        </footer>
      </main>
    </div>
  );
}


