"use client";

import { useState } from "react";
import Button from "@/components/ui/custom/Button";
import Card from "@/components/cards/Card";
import Badge from "@/components/ui/custom/Badge";
import Input from "@/components/ui/custom/Input";
import { Sparkles, Palette, Layers, CheckCircle2 } from "lucide-react";

export default function StylingPage() {
  const [buttonLoading, setButtonLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleButtonClick = () => {
    setButtonLoading(true);
    setTimeout(() => {
      setButtonLoading(false);
      alert("¡Acción completada con éxito!");
    }, 2000);
  };

  const validateEmail = (value: string) => {
    setEmail(value);
    if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailError("Email inválido (ejemplo: usuario@dominio.com)");
    } else {
      setEmailError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailError && name && email) {
      alert(`Registro completado:\nNombre: ${name}\nEmail: ${email}`);
    } else {
      if (!name) alert("El nombre es requerido.");
      else if (!email || emailError) alert("Ingresa un correo válido.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 py-16 px-6 sm:px-8 lg:px-12 relative overflow-hidden">
      
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-indigo-100 via-fuchsia-50/50 to-transparent blur-3xl opacity-70 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Header Vibrant */}
        <div className="flex flex-col items-center text-center space-y-5 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase text-white bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-2.5 rounded-full shadow-lg shadow-indigo-500/25">
            <Sparkles size={16} /> Ejercicio 1 • Custom Components
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight">
            Sistema de <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-fuchsia-500">Diseño Híbrido</span>
          </h1>
          <p className="text-lg text-slate-700 font-medium leading-relaxed">
            Componentes construidos combinando la precisión de CSS Modules para interacciones avanzadas y Tailwind CSS para estructuras adaptativas vibrantes.
          </p>
        </div>

        {/* Section 1: Buttons & Form (Balanced 2-column layout) */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          
          <section className="space-y-6">
            <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <Palette size={18} className="text-indigo-500" /> Elementos Interactivos
            </h2>
            <Card hover={false} className="border border-indigo-100/50 shadow-[0_8px_30px_rgba(79,70,229,0.06)] bg-white p-10 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-[100px] -z-10" />
              <div className="space-y-10 relative z-10">
                <div>
                  <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-5 bg-indigo-50 inline-block px-3 py-1 rounded-md">Botones de Acción</h3>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button variant="primary" size="lg">Primario</Button>
                    <Button variant="secondary" size="md">Secundario</Button>
                    <Button variant="outline" size="sm">Contorno</Button>
                  </div>
                </div>
                <div className="h-px bg-slate-100 w-full" />
                <div>
                  <h3 className="text-xs font-bold text-fuchsia-600 uppercase tracking-wider mb-5 bg-fuchsia-50 inline-block px-3 py-1 rounded-md">Estados y Carga</h3>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button variant="primary" loading={buttonLoading} onClick={handleButtonClick}>
                      {buttonLoading ? "Procesando" : "Ejecutar Tarea"}
                    </Button>
                    <Button variant="secondary" disabled>No disponible</Button>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          <section className="space-y-6">
            <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-500" /> Validación de Datos
            </h2>
            <Card hover={false} className="border border-indigo-100/50 shadow-[0_10px_40px_rgba(79,70,229,0.1)] bg-white p-10 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
              <div className="mb-8">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Crear cuenta</h3>
                <p className="text-sm text-slate-500 font-medium mt-2">Completa tus datos para registrarte en el portal.</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Nombre Completo"
                  value={name}
                  onChange={setName}
                  required
                  icon={
                    <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  }
                />

                <Input
                  label="Correo Electrónico"
                  type="email"
                  value={email}
                  onChange={validateEmail}
                  error={emailError}
                  required
                  icon={
                    <svg className="w-5 h-5 text-fuchsia-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  }
                />

                <div className="pt-4">
                  <Button type="submit" variant="primary" size="lg" fullWidth>
                    Registrar Usuario
                  </Button>
                </div>
              </form>
            </Card>
          </section>

        </div>

        {/* Section 2: Badges (Full Width Showcase) */}
        <section className="space-y-6">
          <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
            <Layers size={18} className="text-sky-500" /> Indicadores Visuales
          </h2>
          <Card hover={false} className="border border-sky-100 shadow-[0_8px_30px_rgba(14,165,233,0.06)] bg-white p-10 rounded-3xl relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-sky-50 rounded-tl-[200px] -z-10" />
            <div className="grid md:grid-cols-2 gap-10 relative z-10">
              <div>
                <h3 className="text-xs font-bold text-sky-600 uppercase tracking-wider mb-5 bg-sky-50 inline-block px-3 py-1 rounded-md">Estados Semánticos</h3>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="success" size="lg">Aprobado</Badge>
                  <Badge variant="error" size="lg">Denegado</Badge>
                  <Badge variant="warning" size="lg">En Revisión</Badge>
                  <Badge variant="info" size="lg">Actualizado</Badge>
                  <Badge variant="neutral" size="lg">Borrador</Badge>
                </div>
              </div>
              <div className="hidden md:block w-px h-full bg-slate-100 mx-auto" />
              <div>
                <h3 className="text-xs font-bold text-sky-600 uppercase tracking-wider mb-5 bg-sky-50 inline-block px-3 py-1 rounded-md">Variantes Redondeadas</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <Badge variant="success" size="md" rounded>Activo</Badge>
                  <Badge variant="error" size="lg" rounded>Fallido Crítico</Badge>
                  <Badge variant="warning" size="md" rounded>Pendiente</Badge>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Section 3: Premium Cards (Full Width Grid) */}
        <section className="space-y-6">
          <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
            <Sparkles size={18} className="text-amber-500" /> Tarjetas Premium Modulares
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card
              title="Diseño Modular"
              subtitle="Alta resolución visual"
              image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
              className="border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.08)] rounded-3xl hover:-translate-y-2 transition-transform duration-300"
              footer={
                <div className="flex justify-between items-center w-full">
                  <Badge variant="info" size="sm" className="bg-sky-100 text-sky-700 border-sky-200">Tecnología</Badge>
                  <span className="text-xs text-slate-500 font-bold">2026</span>
                </div>
              }
            >
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Contenedores con imágenes inmersivas, efectos sutiles de ampliación y soporte de múltiples layouts dinámicos.
              </p>
            </Card>

            <Card
              title="Analítica Avanzada"
              subtitle="Métricas en tiempo real"
              image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
              className="border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.08)] rounded-3xl hover:-translate-y-2 transition-transform duration-300"
              footer={
                <div className="flex justify-between items-center w-full">
                  <Badge variant="warning" size="sm" className="bg-amber-100 text-amber-700 border-amber-200">Dashboard</Badge>
                  <span className="text-xs text-slate-500 font-bold">En vivo</span>
                </div>
              }
            >
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Visualización de datos integrada con componentes modulares que responden a la interacción del usuario.
              </p>
            </Card>

            <Card
              title="Seguridad Robusta"
              subtitle="Protección integral"
              image="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=600&q=80"
              className="border border-slate-200 shadow-[0_10px_30px_rgba(0,0,0,0.08)] rounded-3xl hover:-translate-y-2 transition-transform duration-300"
              footer={
                <div className="flex justify-between items-center w-full">
                  <Badge variant="success" size="sm" className="bg-emerald-100 text-emerald-700 border-emerald-200">Secured</Badge>
                  <span className="text-xs text-slate-500 font-bold">JWT / OAuth</span>
                </div>
              }
            >
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Arquitectura diseñada con los más altos estándares de seguridad y validaciones asíncronas.
              </p>
            </Card>
          </div>
        </section>

      </div>
    </div>
  );
}
