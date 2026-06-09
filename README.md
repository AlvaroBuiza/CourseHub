# 🎓 CourseHub

Aplicación SPA para la gestión de cursos y estudiantes. Permite crear, editar y eliminar cursos, matricular estudiantes en ellos y ver qué alumnos pertenecen a cada curso. Los datos persisten en el navegador mediante localStorage.

---

## 📸 Tech Stack

| | Tecnología |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Enrutamiento | React Router DOM v7 |
| Estilos | Bootstrap 5 |
| Persistencia | localStorage (sin backend) |

---

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── CourseComponents/    # Formulario, lista y fila de cursos
│   ├── StudentComponents/   # Formulario, lista y fila de estudiantes
│   ├── NavBar.tsx
│   ├── Searcher.tsx
│   ├── Paginator.tsx
│   └── ConfirmModal.tsx
├── context/                 # CourseContext y StudentContext
├── data/                    # Datos iniciales de cursos y estudiantes
├── hooks/                   # useLocalStorage, usePagination, useFilteredCourses, useFilteredStudents
├── models/                  # Tipos Course y Student
├── pages/                   # Home, CoursesPage, StudentPage
└── types/
```

---

## 🚀 Puesta en marcha

### Requisitos previos

- Node.js 18+

### Instalación y arranque

```bash
npm install
npm run dev
```

La app queda disponible en `http://localhost:5173`.

> No necesita backend ni base de datos. Los datos se guardan en el localStorage del navegador.

---

## ✨ Funcionalidades

- CRUD completo de cursos y estudiantes
- Matriculación de estudiantes en cursos
- Vista de alumnos por curso
- Búsqueda y filtrado en ambas listas
- Paginación
- Modal de confirmación para borrado
- Persistencia de datos con localStorage
- Navegación con React Router (rutas anidadas y parámetros)

---

## 📋 Modelos de datos

```ts
type Course = {
  id:         number
  title:      string
  instructor: string
  capacity:   number
}

type Student = {
  id:       number
  name:     string
  email:    string
  courseId: number
}
```

---

## 🔀 Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Página de inicio |
| `/courses` | Listado de cursos |
| `/courses/new` | Crear curso |
| `/courses/edit/:id` | Editar curso |
| `/courses/:courseId/students` | Estudiantes de un curso |
| `/students` | Listado de estudiantes |
| `/students/new` | Crear estudiante |
| `/students/edit/:id` | Editar estudiante |
