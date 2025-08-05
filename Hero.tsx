import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-r from-purple-600 via-orange-500 to-purple-600 bg-[length:200%_200%] animate-gradient">
      <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="text-5xl font-bold text-white">
        Abonnements à prix réduit 🔥
      </motion.h1>
      <p className="text-white text-lg mt-4 max-w-xl">
        Netflix, Spotify, Apple Music et Snapchat+ moins chers, rapide et fiable
      </p>
      <div className="mt-8 flex gap-4">
        <a href="https://wa.me/22996475943" className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full text-white font-bold shadow-lg hover:scale-105 transition">WhatsApp</a>
        <a href="https://t.me/meudaservice" className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-full text-white font-bold shadow-lg hover:scale-105 transition">Telegram</a>
      </div>
    </section>
  );
}
