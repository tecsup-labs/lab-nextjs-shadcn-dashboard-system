"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/shadcn/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/shadcn/tabs"
import { Button } from "@/components/ui/shadcn/button"
import { Badge } from "@/components/ui/shadcn/badge"
import { Avatar, AvatarFallback } from "@/components/ui/shadcn/avatar"
import { ProjectForm } from "@/components/ProjectForm"
import { TaskTable } from "@/components/TaskTable"
import { FolderKanban, CheckCircle2, Clock, Users, Activity, Sparkles, LayoutList, BellRing } from "lucide-react"

interface Project {
  title: string;
  description: string;
  status: string;
  progress: number;
  team: number;
}

const initialProjects: Project[] = [
  {
    title: "E-commerce Platform",
    description: "Plataforma de comercio electrónico con Next.js 15 y React 19",
    status: "En progreso",
    progress: 65,
    team: 5,
  },
  {
    title: "Mobile App",
    description: "Aplicación móvil nativa híbrida con React Native",
    status: "En revisión",
    progress: 90,
    team: 3,
  },
  {
    title: "Dashboard Analytics",
    description: "Panel de análisis interactivo con visualización de datos",
    status: "Planificado",
    progress: 20,
    team: 4,
  },
  {
    title: "API Gateway",
    description: "Enrutador de microservicios robusto desarrollado con Node.js",
    status: "En progreso",
    progress: 45,
    team: 6,
  },
];

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  const handleAddProject = (newProj: Project) => {
    setProjects((prev) => [newProj, ...prev]);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#f8fafc] text-slate-900 py-12 px-6 sm:px-8 lg:px-12 relative overflow-hidden">
      
      {/* Soft Background Gradient for Premium Feel */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-indigo-100/60 via-sky-50/40 to-transparent blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* Header - Vibrant Premium Minimalist */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between pb-8 border-b border-indigo-100 gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase text-white bg-gradient-to-r from-indigo-600 to-sky-500 px-4 py-2 rounded-full shadow-lg shadow-indigo-500/20">
              <Activity size={16} /> Dashboard Central
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              Panel Operativo
            </h1>
            <p className="text-lg text-slate-700 font-medium max-w-2xl leading-relaxed">
              Monitoreo técnico de proyectos, hitos y gestión en tiempo real del equipo de ingenieros del laboratorio.
            </p>
          </div>
          <div className="shrink-0">
            <ProjectForm onAddProject={handleAddProject} />
          </div>
        </div>

        {/* Tabs Navigation */}
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="bg-white p-2 rounded-2xl gap-2 w-full max-w-lg grid grid-cols-4 h-14 shadow-md border border-slate-200/60">
            <TabsTrigger value="overview" className="rounded-xl font-bold py-2 text-xs text-slate-500 data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all">Resumen</TabsTrigger>
            <TabsTrigger value="projects" className="rounded-xl font-bold py-2 text-xs text-slate-500 data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all">Proyectos</TabsTrigger>
            <TabsTrigger value="team" className="rounded-xl font-bold py-2 text-xs text-slate-500 data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all">Equipo</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-xl font-bold py-2 text-xs text-slate-500 data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all">Ajustes</TabsTrigger>
          </TabsList>

          {/* Tab: Overview */}
          <TabsContent value="overview" className="space-y-8 animate-in fade-in-50 duration-500">
            
            {/* Vibrant Stat Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-0 shadow-[0_10px_30px_rgba(79,70,229,0.08)] rounded-3xl bg-white p-8 hover:-translate-y-2 transition-all relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform" />
                <div className="flex items-center justify-between pb-6">
                  <span className="text-xs font-black text-indigo-900 uppercase tracking-widest">Proyectos</span>
                  <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                    <FolderKanban size={24} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="text-5xl font-black text-slate-900">{projects.length}</div>
                <p className="text-xs text-indigo-700 mt-3 font-bold bg-indigo-50 inline-block px-3 py-1 rounded-full">+2 recientes hoy</p>
              </Card>

              <Card className="border-0 shadow-[0_10px_30px_rgba(16,185,129,0.08)] rounded-3xl bg-white p-8 hover:-translate-y-2 transition-all relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform" />
                <div className="flex items-center justify-between pb-6">
                  <span className="text-xs font-black text-emerald-900 uppercase tracking-widest">Completadas</span>
                  <div className="h-12 w-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
                    <CheckCircle2 size={24} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="text-5xl font-black text-slate-900">143</div>
                <p className="text-xs text-emerald-700 mt-3 font-bold bg-emerald-50 inline-block px-3 py-1 rounded-full">+19% incremento</p>
              </Card>

              <Card className="border-0 shadow-[0_10px_30px_rgba(245,158,11,0.08)] rounded-3xl bg-white p-8 hover:-translate-y-2 transition-all relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform" />
                <div className="flex items-center justify-between pb-6">
                  <span className="text-xs font-black text-amber-900 uppercase tracking-widest">Desarrollo</span>
                  <div className="h-12 w-12 rounded-2xl bg-amber-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/30">
                    <Clock size={24} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="text-5xl font-black text-slate-900">324h</div>
                <p className="text-xs text-amber-700 mt-3 font-bold bg-amber-50 inline-block px-3 py-1 rounded-full">+12h registradas</p>
              </Card>

              <Card className="border-0 shadow-[0_10px_30px_rgba(217,70,239,0.08)] rounded-3xl bg-white p-8 hover:-translate-y-2 transition-all relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-fuchsia-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform" />
                <div className="flex items-center justify-between pb-6">
                  <span className="text-xs font-black text-fuchsia-900 uppercase tracking-widest">Staff</span>
                  <div className="h-12 w-12 rounded-2xl bg-fuchsia-500 flex items-center justify-center text-white shadow-lg shadow-fuchsia-500/30">
                    <Users size={24} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="text-5xl font-black text-slate-900">8</div>
                <p className="text-xs text-fuchsia-700 mt-3 font-bold bg-fuchsia-50 inline-block px-3 py-1 rounded-full">Miembros activos</p>
              </Card>
            </div>

            {/* Layout correction: Full Width Task Table instead of squished */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b-2 border-indigo-100 pb-3">
                <h3 className="text-base font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <LayoutList size={20} className="text-indigo-600" />
                  Lista de Tareas Globales
                </h3>
              </div>
              {/* Added w-full and overflow-x-auto so table doesn't get cut off */}
              <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-slate-200 overflow-x-auto">
                <div className="min-w-[800px]">
                  <TaskTable />
                </div>
              </div>
            </div>

            {/* Recent Activity Full Width Row */}
            <div className="space-y-6 pt-4">
              <div className="flex items-center justify-between border-b-2 border-indigo-100 pb-3">
                <h3 className="text-base font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <BellRing size={20} className="text-indigo-600" />
                  Registro de Actividad Reciente
                </h3>
              </div>
              <Card className="border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.06)] rounded-3xl bg-white p-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    { user: "María García", action: "completó el hito", task: "Autenticación JWT", time: "Hace 5m", initial: "MG", color: "bg-gradient-to-br from-indigo-500 to-blue-600" },
                    { user: "Juan Pérez", action: "comentó en", task: "Configuración CORS", time: "Hace 1h", initial: "JP", color: "bg-gradient-to-br from-emerald-400 to-emerald-600" },
                    { user: "Ana López", action: "diseñó", task: "Wireframes Figma", time: "Hace 2h", initial: "AL", color: "bg-gradient-to-br from-rose-400 to-rose-600" },
                    { user: "Carlos Ruiz", action: "actualizó", task: "Métricas Doc", time: "Hace 3h", initial: "CR", color: "bg-gradient-to-br from-sky-400 to-sky-600" },
                  ].map((activity, i) => (
                    <div key={i} className="flex gap-4 items-start bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                      <Avatar className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-sm shadow-md text-white ${activity.color}`}>
                        <AvatarFallback className="bg-transparent text-white">{activity.initial}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-black text-slate-900">
                          {activity.user}
                        </p>
                        <p className="text-xs text-slate-600 font-medium leading-tight">
                          {activity.action} <span className="font-black text-indigo-700">{activity.task}</span>
                        </p>
                        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-2">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Tab: Projects */}
          <TabsContent value="projects" className="space-y-6 animate-in fade-in-50 duration-300">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <Card key={i} className="border border-indigo-50 shadow-[0_8px_30px_rgba(79,70,229,0.06)] rounded-3xl bg-white p-8 flex flex-col justify-between hover:shadow-[0_12px_40px_rgba(79,70,229,0.15)] transition-all hover:-translate-y-2 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-50 to-transparent rounded-bl-full -z-10" />
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">{project.title}</h4>
                      <Badge variant="outline" className="rounded-md font-bold text-[10px] uppercase tracking-widest bg-slate-900 text-white border-0 shadow-sm">
                        {project.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">{project.description}</p>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-slate-100">
                    <div className="mb-5">
                      <div className="flex items-center justify-between text-xs font-black mb-3">
                        <span className="text-slate-500 uppercase tracking-widest">Avance Global</span>
                        <span className="text-indigo-600 text-sm">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-sky-400 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-700 font-bold uppercase tracking-wider flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
                        <Users size={14} className="text-indigo-500" /> {project.team} devs
                      </span>
                      <Button size="sm" variant="ghost" className="rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md cursor-pointer h-9 px-4">
                        Ver hito →
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Tab: Team */}
          <TabsContent value="team" className="space-y-6 animate-in fade-in-50 duration-300">
            <Card className="border border-indigo-50 shadow-[0_8px_30px_rgba(79,70,229,0.06)] rounded-3xl bg-white p-10">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { name: "María García", role: "Frontend Tech Lead", email: "maria.garcia@tecsup.edu.pe", status: "Activo", initial: "MG", color: "bg-indigo-500 text-white" },
                  { name: "Juan Pérez", role: "Backend Developer Expert", email: "juan.perez@tecsup.edu.pe", status: "Activo", initial: "JP", color: "bg-emerald-500 text-white" },
                  { name: "Ana López", role: "Lead UI/UX Designer", email: "ana.lopez@tecsup.edu.pe", status: "Ausente", initial: "AL", color: "bg-rose-500 text-white" },
                  { name: "Carlos Ruiz", role: "DevOps & Cloud Engineer", email: "carlos.ruiz@tecsup.edu.pe", status: "Activo", initial: "CR", color: "bg-sky-500 text-white" },
                  { name: "Laura Martínez", role: "Product Manager", email: "laura.martinez@tecsup.edu.pe", status: "Activo", initial: "LM", color: "bg-purple-500 text-white" },
                ].map((member, i) => (
                  <div key={i} className="flex items-center gap-5 p-6 border border-slate-200 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all hover:-translate-y-1">
                    <Avatar className={`h-14 w-14 rounded-full flex items-center justify-center font-black text-base shadow-md ${member.color}`}>
                      <AvatarFallback className="bg-transparent">{member.initial}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 overflow-hidden">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-base font-black text-slate-900 truncate">{member.name}</p>
                        <div className={`h-3 w-3 rounded-full shrink-0 shadow-sm ${member.status === 'Activo' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
                      </div>
                      <p className="text-xs text-indigo-600 font-black uppercase tracking-wider truncate mt-1">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Tab: Settings */}
          <TabsContent value="settings" className="animate-in fade-in-50 duration-300">
            <Card className="border border-indigo-50 shadow-[0_8px_30px_rgba(79,70,229,0.06)] rounded-3xl bg-white p-10 text-center py-24">
              <div className="mx-auto w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 mb-6 shadow-inner border border-indigo-100">
                <Activity size={36} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-4">Panel de Configuración Activo</h3>
              <p className="text-lg text-slate-600 font-medium max-w-lg mx-auto">
                El entorno de producción está optimizado y sincronizado. No hay alertas críticas registradas en el sistema.
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
