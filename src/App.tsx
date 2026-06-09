import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import CoursesPage from "./pages/CoursesPage"
import { CourseFormPage } from "./components/CourseComponents/CourseForm"
import { NavBar } from "./components/NavBar"
import { StudentListByCourse } from "./components/CourseComponents/StudentListByCourse"
import { StudentFormPage } from "./components/StudentComponents/StudentFormPage"
import StudentsPage from "./pages/StudentPage"

const App = () => {
 return (
    
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', color: '#e0e0e0' }}>
      
       <NavBar />{/*NavBar por el que el usuario podrá navegar entre las diferentes pages */}
      
      <div className="container py-4">
        {/* Etiqueta para establecer las rutas de el proyecto */}
        <Routes>
          {/* //Ruta hacia la raíz */}
          <Route path="/" element={<Home />} />

          {/* //Ruta hacia el listado de cursos */}
          <Route path="/courses" element={<CoursesPage />} />
          {/* //Ruta hacia la creación de un nuevo curso */}
          <Route path="/courses/new" element={<CourseFormPage />} />
          {/* Ruta hacia la edicion de un curso pasandole como parametro el id */}
          <Route path="/courses/edit/:id" element={<CourseFormPage />} />
          {/* Ruta hacia la visualizacion de los estudiantes que hay dentro de un curso */}
          <Route path="/courses/:courseId/students" element={<StudentListByCourse />} />
          
          {/* //Ruta hacia la lista de estudiantes */}
          <Route path="/students" element={<StudentsPage />} />
          {/* Ruta hacia la creación de un nuevo estudiante */}
          <Route path="/students/new" element={<StudentFormPage />} />
          {/* //Ruta hacia la edicion de un estudiante pasandole como parametro el id */}
          <Route path="/students/edit/:id" element={<StudentFormPage />} />
        </Routes>
      </div>
    </div>
 )
}

export default App;