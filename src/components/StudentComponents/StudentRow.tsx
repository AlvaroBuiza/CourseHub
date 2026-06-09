import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { StudentContext } from "../../context/StudentContext";
import { CourseContext } from "../../context/CourseContext"; 
import ConfirmModal from "../ConfirmModel"; 
import type { Student } from "../../models/Student"; 

//definimos que este componente recibe obligatoriamente un estudiante por props
interface StudentRowProps {
    student: Student;
}

//componente que pinta cada fila de la tabla de estudiantes
export const StudentRow = ({ student }: StudentRowProps) => {
    
    //sacamos la función de borrar del contexto para poder eliminar al alumno
    const { deleteStudent } = useContext(StudentContext);
    //necesitamos los cursos para saber cómo se llama el curso del alumno, no solo su id
    const { courses } = useContext(CourseContext); 
    //estado para controlar si se ve o no la ventanita de confirmación de borrado
    const [showModal, setShowModal] = useState(false);
    //hook para poder movernos a la página de edición
    const navigate = useNavigate();

    //buscamos el curso que coincide con el id que tiene el alumno
    //si no lo encontramos o es 0, mostramos que no está asignado
    const courseTitle = courses.find(c => c.id === student.courseId)?.title || "Unassigned";

    return (
        <>
            <tr>
                <td className="ps-3 fw-bold text-light">{student.name}</td>
                <td>
                    <a href={`mailto:${student.email}`} className="text-decoration-none" style={{ color: '#e0aaff' }}>
                        {student.email}
                    </a>
                </td>
                <td>
                    <span 
                        className="badge border" 
                        style={{ 
                            backgroundColor: '#240046', 
                            borderColor: '#7b2cbf', 
                            color: '#fff' 
                        }}
                    >
                        {courseTitle}
                    </span>
                </td>
                <td className="text-end pe-3">
                    <div className="d-flex gap-2 justify-content-end">
                        {/* boton mediante routing en el que accedemos a al edicion del student */}
                        <button 
                            className="btn btn-sm btn-outline-warning"
                            onClick={() => navigate(`/students/edit/${student.id}`)}
                        >
                            Edit
                        </button>
                        {/* boton mediante routing en el que accedemos al borrado del alumno */}
                        <button 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => setShowModal(true)}
                        >
                           Remove
                        </button>
                    </div>
                </td>
            </tr>

            {/* Uso del modal de confirmacion */}
                        <ConfirmModal 
                            show={showModal} 
                            title="Delete Student" 
                            text={`Do you want to delete student ${student.name}?`} 
                            name="" 
                            onAction={() => {
                                deleteStudent(student.id);
                                setShowModal(false);
                            }} 
                            onCancel={() => setShowModal(false)} 
                        />
                    
        </>
    );
};