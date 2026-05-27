import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lab 11: Componentes y Estilización - Tecsup",
  description: "Desarrollo de interfaces responsivas y reutilizables usando CSS Modules, Tailwind CSS y shadcn/ui. Por Antony Cholan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased scroll-smooth">
      <body className={`${inter.className} min-h-full flex flex-col bg-slate-50/30 text-slate-800`}>
        
        {/* Navigation Sticky Header */}
        <header className="sticky top-0 z-50 w-full border-b border-slate-100/80 bg-white/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <span className="h-8 w-8 rounded-lg bg-slate-900 flex items-center justify-center text-white font-bold text-sm shadow-sm transition-transform group-hover:scale-105">
                T
              </span>
              <span className="font-bold text-sm text-slate-900 tracking-tight">
                TECSUP <span className="text-slate-400 font-medium">LAB 11</span>
              </span>
            </Link>

            <nav className="flex items-center gap-8">
              <Link
                href="/"
                className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider"
              >
                Inicio
              </Link>
              <Link
                href="/styling"
                className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider"
              >
                Ejercicio 1
              </Link>
              <Link
                href="/dashboard"
                className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider"
              >
                Ejercicio 2
              </Link>
            </nav>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 flex flex-col">{children}</main>

        {/* Premium Light Footer */}
        <footer className="w-full bg-white border-t border-slate-100 py-16 px-6">
          <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3">
            
            {/* Branding Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-8 w-8 rounded-lg bg-slate-900 flex items-center justify-center text-white font-bold text-sm">
                  T
                </span>
                <span className="font-bold text-sm text-slate-900 tracking-tight">
                  TECSUP <span className="text-slate-400 font-medium">LABORATORIO 11</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium leading-relaxed max-w-sm">
                Laboratorio desarrollado como demostración técnica de la arquitectura de componentes y estilización híbrida en Next.js.
              </p>
            </div>

            {/* Academic Column */}
            <div className="space-y-2">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Información Académica
              </h5>
              <div className="text-xs font-semibold text-slate-800">
                Curso: Desarrollo de Aplicaciones Web Avanzado
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Profesor: Ricardo Coello Palomino
              </div>
              <div className="text-xs text-slate-400 font-medium font-mono">
                Semana 11 • 2026
              </div>
            </div>

            {/* Student Column */}
            <div className="space-y-2">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Estudiante Autor
              </h5>
              <div className="text-xs font-semibold text-slate-800">
                Antony Cholan
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Sección: C24 seccion C
              </div>
              <div className="text-[11px] text-slate-400 font-bold">
                TECSUP PERÚ • Lima
              </div>
            </div>

          </div>

          <div className="max-w-7xl mx-auto border-t border-slate-100 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-slate-400 font-medium font-mono">
              © 2026 Tecsup. Todos los derechos reservados.
            </p>
            <div className="flex gap-4">
              <span className="text-[10px] text-slate-400 font-bold hover:text-slate-600 transition-colors uppercase tracking-wider">
                React 19
              </span>
              <span className="text-[10px] text-slate-400 font-bold hover:text-slate-600 transition-colors uppercase tracking-wider">
                Next.js 15
              </span>
              <span className="text-[10px] text-slate-400 font-bold hover:text-slate-600 transition-colors uppercase tracking-wider">
                Tailwind CSS
              </span>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
