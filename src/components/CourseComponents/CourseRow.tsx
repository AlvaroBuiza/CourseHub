
import { useContext, useState } from "react";
import type { CourseRowProps } from "../../types";
import { CourseContext } from "../../context/CourseContext";
import { StudentContext } from "../../context/StudentContext"; 
import { useNavigate } from "react-router-dom";
import ConfirmModal from "../ConfirmModel";

//componente que pinta cada fila de la tabla de cursos
export const CourseRow = ({course}: CourseRowProps) => {

    //necesitamos la función de borrar curso y la lista de estudiantes para contar cuántos hay
    const { deleteCourse } = useContext(CourseContext);
    const { students, updateStudent } = useContext(StudentContext); 
    //estado para controlar si se muestra el modal de confirmación de borrado
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();

    //calculamos cuántos alumnos hay matriculados en este curso filtrando por id
    const enrolledCount = students.filter(s => s.courseId === course.id).length;

    //función para ir a la vista de detalles de los estudiantes de este curso
    const handleViewStudents = () => {
        //usamos el id en la url para poder recuperarlo luego
        navigate(`/courses/${course.id}/students`);
    }

  

    return(
        <>
            <tr>
                <td className="ps-3 fw-bold text-light">{course.title}</td>
                <td className="text-light opacity-75">{course.instructor}</td>
                <td>
                    <span 
                        className="badge rounded-pill px-3 py-2"
                        style={{ 
                            //si el curso está lleno o pasado de capacidad, lo ponemos en rojo, si no en morado
                            backgroundColor: enrolledCount >= course.capacity ? '#5a1828' : '#3c096c', 
                            color: enrolledCount >= course.capacity ? '#ff8fa3' : '#e0aaff',
                            cursor: 'pointer',
                            border: enrolledCount >= course.capacity ? '1px solid #ff4d6d' : '1px solid #7b2cbf'
                        }}
                        title="View enrolled students"
                        onClick={handleViewStudents}
                    >
                        <i className="bi bi-people-fill me-2"></i>
                        
                        {enrolledCount} / {course.capacity}
                    </span>
                </td>
                <td className="text-end pe-3">
                    <div className="d-flex gap-2 justify-content-end">
                        <button 
                            className="btn btn-sm btn-outline-warning"
                            onClick={() => navigate(`/courses/edit/${course.id}`)}
                        >
                            Edit
                        </button>
                        <button 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => setShowModal(true)}
                        >
                            Delete
                        </button>
                    </div>
                </td>
            </tr>
            
           
                        <ConfirmModal 
                            show={showModal} 
                            title="Delete Course" 
                            text={`Are you sure you want to delete ${course.title}?`} 
                            name="" 
                            onAction={() => {
                            
                            const studentsInCourse = students.filter(s => s.courseId === course.id);

                            
                            studentsInCourse.forEach(student => {
                                updateStudent({ ...student, courseId: 0 });
                            });

                            
                            deleteCourse(course.id);
                            setShowModal(false);
                        }}
                            onCancel={() => setShowModal(false)} 
                        />
                    
        </>
    )
}