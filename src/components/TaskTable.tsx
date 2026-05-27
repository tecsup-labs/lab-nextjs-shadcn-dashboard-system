"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/shadcn/table"
import { Checkbox } from "@/components/ui/shadcn/checkbox"
import { Badge } from "@/components/ui/shadcn/badge"

interface Task {
  id: number;
  title: string;
  project: string;
  status: "En progreso" | "Pendiente" | "Completado" | "En revisión";
  priority: "Baja" | "Media" | "Alta" | "Urgente";
  assignee: string;
  dueDate: string;
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Implementar autenticación JWT",
    project: "E-commerce Platform",
    status: "En progreso",
    priority: "Alta",
    assignee: "María García",
    dueDate: "2025-11-15",
  },
  {
    id: 2,
    title: "Diseñar pantalla de perfil",
    project: "Mobile App",
    status: "Pendiente",
    priority: "Media",
    assignee: "Ana López",
    dueDate: "2025-11-20",
  },
  {
    id: 3,
    title: "Configurar API Gateway y microservicios",
    project: "API Gateway",
    status: "En progreso",
    priority: "Alta",
    assignee: "Carlos Ruiz",
    dueDate: "2025-11-18",
  },
  {
    id: 4,
    title: "Pruebas de carga e inyección",
    project: "E-commerce Platform",
    status: "Completado",
    priority: "Urgente",
    assignee: "Juan Pérez",
    dueDate: "2025-11-10",
  },
  {
    id: 5,
    title: "Maquetación de landing page e-commerce",
    project: "Marketing Website",
    status: "Completado",
    priority: "Baja",
    assignee: "Laura Martínez",
    dueDate: "2025-11-05",
  }
];

export function TaskTable() {
  const [taskList, setTaskList] = useState<Task[]>(initialTasks)

  const toggleTaskStatus = (id: number) => {
    setTaskList(prev =>
      prev.map(task => {
        if (task.id === id) {
          const nextStatus = task.status === "Completado" ? "Pendiente" : "Completado"
          return { ...task, status: nextStatus }
        }
        return task
      })
    )
  }

  const getPriorityVariant = (priority: Task["priority"]) => {
    switch (priority) {
      case "Baja":
        return "secondary"
      case "Media":
        return "outline"
      case "Alta":
        return "default"
      case "Urgente":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusVariant = (status: Task["status"]) => {
    switch (status) {
      case "Completado":
        return "bg-emerald-50 text-emerald-700 border-emerald-200"
      case "En progreso":
        return "bg-amber-50 text-amber-700 border-amber-200"
      case "En revisión":
        return "bg-sky-50 text-sky-700 border-sky-200"
      default:
        return "bg-slate-100 text-slate-700 border-slate-200"
    }
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-sm">
      <Table>
        <TableCaption className="pb-4 text-xs text-slate-400">Listado actual de tareas pendientes y completadas.</TableCaption>
        <TableHeader className="bg-slate-50/75">
          <TableRow>
            <TableHead className="w-[50px]"></TableHead>
            <TableHead className="font-bold text-slate-700">Tarea</TableHead>
            <TableHead className="font-bold text-slate-700">Proyecto</TableHead>
            <TableHead className="font-bold text-slate-700">Asignado</TableHead>
            <TableHead className="font-bold text-slate-700">Prioridad</TableHead>
            <TableHead className="font-bold text-slate-700">Fecha de entrega</TableHead>
            <TableHead className="font-bold text-slate-700">Estado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {taskList.map((task) => (
            <TableRow key={task.id} className="hover:bg-slate-50/50 transition-colors">
              <TableCell className="align-middle">
                <Checkbox
                  checked={task.status === "Completado"}
                  onCheckedChange={() => toggleTaskStatus(task.id)}
                  className="rounded border-slate-300 h-4.5 w-4.5 data-[state=checked]:bg-indigo-600 cursor-pointer"
                />
              </TableCell>
              <TableCell className="font-semibold text-slate-800 align-middle">
                <span className={task.status === "Completado" ? "line-through text-slate-400 font-normal" : ""}>
                  {task.title}
                </span>
              </TableCell>
              <TableCell className="text-slate-500 font-medium align-middle">{task.project}</TableCell>
              <TableCell className="text-slate-600 align-middle font-medium">{task.assignee}</TableCell>
              <TableCell className="align-middle">
                <Badge variant={getPriorityVariant(task.priority)} className="rounded-lg font-semibold tracking-wide px-2 py-0.5">
                  {task.priority}
                </Badge>
              </TableCell>
              <TableCell className="text-slate-400 text-xs font-mono align-middle">{task.dueDate}</TableCell>
              <TableCell className="align-middle">
                <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 border rounded-lg ${getStatusVariant(task.status)}`}>
                  {task.status}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
