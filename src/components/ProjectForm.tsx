"use client"

import { useState } from "react"
import { Button } from "@/components/ui/shadcn/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/shadcn/dialog"
import { Input } from "@/components/ui/shadcn/input"
import { Label } from "@/components/ui/shadcn/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/shadcn/select"

interface ProjectFormProps {
  onAddProject?: (project: {
    title: string;
    description: string;
    category: string;
    priority: string;
    status: string;
    progress: number;
    team: number;
  }) => void;
}

export function ProjectForm({ onAddProject }: ProjectFormProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    priority: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.category || !formData.priority) {
      alert("Por favor completa los campos obligatorios.")
      return
    }

    if (onAddProject) {
      onAddProject({
        title: formData.name,
        description: formData.description || "Sin descripción",
        category: formData.category,
        priority: formData.priority,
        status: "En progreso",
        progress: 0,
        team: 1,
      })
    } else {
      alert(`¡Proyecto creado con éxito!\nNombre: ${formData.name}\nCategoría: ${formData.category}\nPrioridad: ${formData.priority}`)
    }
    
    // Limpiar y cerrar
    setFormData({ name: "", description: "", category: "", priority: "" })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button className="cursor-pointer shadow-sm hover:shadow bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all rounded-xl py-5 px-4 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2 h-4.5 w-4.5"
          >
            <path d="M5 12h14" />
            <path d="M12 5v14" />
          </svg>
          Nuevo Proyecto
        </Button>
      } />
      <DialogContent className="sm:max-w-[525px] rounded-2xl border border-slate-100 shadow-2xl bg-white p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-800 tracking-tight">Crear Nuevo Proyecto</DialogTitle>
            <DialogDescription className="text-sm text-slate-500">
              Completa la información del proyecto. Click en guardar cuando termines.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label htmlFor="name" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Nombre del Proyecto <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="name"
                placeholder="Mi Proyecto Increíble"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="rounded-xl border-slate-200 text-slate-800 focus-visible:ring-indigo-500 py-5"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description" className="text-xs font-bold text-slate-600 uppercase tracking-wider">Descripción</Label>
              <Input
                id="description"
                placeholder="Breve descripción del proyecto..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="rounded-xl border-slate-200 text-slate-800 focus-visible:ring-indigo-500 py-5"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="category" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Categoría <span className="text-rose-500">*</span>
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value || "" })}
                required
              >
                <SelectTrigger className="rounded-xl border-slate-200 text-slate-700 h-10">
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent className="bg-white border border-slate-100 rounded-xl shadow-lg">
                  <SelectItem value="web">Desarrollo Web</SelectItem>
                  <SelectItem value="mobile">Desarrollo Mobile</SelectItem>
                  <SelectItem value="design">Diseño</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="other">Otro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="priority" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Prioridad <span className="text-rose-500">*</span>
              </Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value || "" })}
                required
              >
                <SelectTrigger className="rounded-xl border-slate-200 text-slate-700 h-10">
                  <SelectValue placeholder="Selecciona la prioridad" />
                </SelectTrigger>
                <SelectContent className="bg-white border border-slate-100 rounded-xl shadow-lg">
                  <SelectItem value="low">Baja</SelectItem>
                  <SelectItem value="medium">Media</SelectItem>
                  <SelectItem value="high">Alta</SelectItem>
                  <SelectItem value="urgent">Urgente</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0 pt-2 border-t border-slate-100">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="rounded-xl border-slate-200 cursor-pointer">
              Cancelar
            </Button>
            <Button type="submit" className="rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer">Crear Proyecto</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
