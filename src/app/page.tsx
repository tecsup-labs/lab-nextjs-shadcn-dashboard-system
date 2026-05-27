"use client"

import { useEffect, useRef } from "react"
import { MeshGradient } from "@paper-design/shaders-react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Palette, LayoutDashboard, Sparkles } from "lucide-react"

export default function ShaderShowcase() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef} className="relative min-h-[calc(100vh-4rem)] bg-[#f8fafc] overflow-hidden flex flex-col justify-center">
      {/* Light Mode Mesh Gradients - Much more vibrant and present */}
      <MeshGradient
        className="absolute inset-0 w-full h-full opacity-80"
        colors={["#f0f9ff", "#e0e7ff", "#f3e8ff", "#e0f2fe", "#ffffff"]}
        speed={0.25}
      />

      <main className="relative z-20 max-w-6xl mx-auto px-6 w-full py-16">
        <div className="text-center md:text-left">
          
          <motion.div
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-white/70 backdrop-blur-xl mb-10 border border-indigo-100 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-indigo-800 text-xs font-bold uppercase tracking-widest relative z-10 flex items-center gap-2">
              <Sparkles size={16} className="text-indigo-500" />
              Laboratorio 11 • Desarrollo Web Avanzado
            </span>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-[5.5rem] lg:text-[7rem] font-bold text-slate-900 mb-6 leading-[1.05] tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="block font-black text-slate-900 drop-shadow-sm">Componentes &</span>
            <motion.span
              className="block font-black text-transparent bg-clip-text mb-4 pb-2"
              style={{
                backgroundImage: "linear-gradient(135deg, #4f46e5 0%, #ec4899 50%, #0ea5e9 100%)",
                backgroundSize: "200% auto",
              }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              Estilización Híbrida
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl font-medium text-slate-700 mb-12 leading-relaxed max-w-2xl mx-auto md:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Este es el resultado de mi trabajo para el Laboratorio 11. En este proyecto he implementado micro-interacciones inmersivas con <strong className="text-indigo-900">Shaders, React 19 y Framer Motion</strong>, enfocado en ofrecer una experiencia de usuario superior y un diseño de calidad profesional.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Link href="/styling">
              <motion.button
                className="group relative flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full bg-slate-900 text-white font-bold text-base transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(79,70,229,0.3)] hover:bg-indigo-950 hover:-translate-y-1 overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Palette size={20} className="relative z-10" />
                <span className="relative z-10">Explorar Ejercicio 1</span>
              </motion.button>
            </Link>

            <Link href="/dashboard">
              <motion.button
                className="group relative flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-800 font-bold text-base transition-all duration-300 border-2 border-slate-200 shadow-sm hover:shadow-md hover:border-sky-300 hover:text-sky-800 hover:-translate-y-1 overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <LayoutDashboard size={20} className="relative z-10" />
                <span className="relative z-10">Ver Dashboard 2</span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </main>

      {/* Floating Modern Badge (moved to top-right to avoid text overlap) */}
      <motion.div 
        className="hidden xl:flex absolute top-20 right-16 z-20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <div className="relative flex items-center bg-white/80 backdrop-blur-xl border border-white p-2 rounded-full shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:scale-105 cursor-default">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 text-white flex items-center justify-center shadow-lg">
            <ArrowRight size={24} className="transform rotate-45" />
          </div>
          <div className="px-6 text-indigo-950 font-black text-lg tracking-wide">
            Tecsup 2026
          </div>
        </div>
      </motion.div>

      {/* Modern Rotating Badge (replaces the ugly black PulsingBorder) */}
      <div className="hidden lg:block absolute bottom-16 right-16 z-30">
        <div className="relative w-40 h-40 flex items-center justify-center">
          {/* Inner static premium gradient orb */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-fuchsia-100 rounded-full blur-xl opacity-60 animate-pulse" />
          <div className="absolute w-20 h-20 bg-white rounded-full shadow-[0_0_40px_rgba(79,70,229,0.3)] border border-indigo-50 flex items-center justify-center z-10">
            <span className="text-2xl font-black text-indigo-600">11</span>
          </div>

          {/* Clean crisp rotating text */}
          <motion.svg
            className="absolute inset-0 w-full h-full z-20"
            viewBox="0 0 100 100"
            animate={{ rotate: 360 }}
            transition={{
              duration: 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            <defs>
              <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
            </defs>
            <text className="text-[10px] font-black uppercase tracking-[0.2em]" fill="#312e81">
              <textPath href="#circlePath" startOffset="0%">
                TECSUP • ANTONY CHOLAN • LABORATORIO 11 •
              </textPath>
            </text>
          </motion.svg>
        </div>
      </div>
    </div>
  )
}
