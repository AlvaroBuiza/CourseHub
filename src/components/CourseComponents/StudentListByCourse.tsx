import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom"; 
import { StudentContext } from "../../context/StudentContext";
import { CourseContext } from "../../context/CourseContext"; 

//componente para ver la lista de alumnos de un curso concreto
export const StudentListByCourse = () => {
    
    //necesitamos ambos contextos, estudiantes y cursos
    const { students } = useContext(StudentContext);
    const { courses } = useContext(CourseContext); 
    //sacamos el id del curso de la url
    const { courseId } = useParams();
    const navigate = useNavigate(); 

    //convertimos el id a número porque viene como string desde la url
    const idNumber = Number(courseId);
    //buscamos el curso para saber su título e instructor
    const currentCourse = courses.find(c => c.id === idNumber);
    //filtramos la lista global de estudiantes para quedarnos solo con los de este curso
    const enrolledStudents = students.filter(student => student.courseId === idNumber);

    const getInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    }

    return (
        <div className="container mt-5">
            
            <div className="d-flex align-items-center mb-4 gap-3">
               <button 
                    className="btn btn-outline-light px-4 py-2 d-inline-flex align-items-center gap-2 shadow-sm"
                    style={{ borderColor: '#6200ea', color: '#e0aaff' }}
                    onClick={() => navigate('/courses')}
                >
                    <i className="bi bi-arrow-left fs-5"></i>
                    <span className="fw-bold">Return to Courses</span>
                </button>
                <div>
                    <h2 className="mb-0 fw-bold" style={{ color: '#9d4edd' }}>
                        {currentCourse ? currentCourse.title : "Course not found"}
                    </h2>
                    <p className="text-secondary mb-0">
                        Instructor: {currentCourse?.instructor || "Unknown"}
                    </p>
                </div>
            </div>

            <div className="card shadow-lg border-0 rounded-4 overflow-hidden" style={{ backgroundColor: '#1e1e2f' }}>
                <div className="card-header py-3 border-0" style={{ backgroundColor: '#240046' }}>
                    <h5 className="mb-0 fw-bold text-light">
                        List of Enrolled Students
                    </h5>
                </div>

                <div className="card-body p-0">
                    {enrolledStudents.length === 0 ? (
                        <div className="text-center py-5">
                            <div className="mb-3 text-secondary opacity-25">
                                <i className="bi bi-people" style={{ fontSize: '4rem' }}></i>
                            </div>
                            <h5 className="text-secondary">There are no registered students</h5>
                            <p className="text-secondary small">
                                This course does not yet have any enrolled students
                            </p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-dark table-hover align-middle mb-0" style={{ backgroundColor: '#1e1e2f' }}>
                                <thead style={{ backgroundColor: '#161625' }}>
                                    <tr>
                                        <th className="ps-4 py-3 text-secondary text-uppercase small">Student</th>
                                        <th className="py-3 text-secondary text-uppercase small">Email</th>
                                    </tr>
                                </thead>
                                <tbody style={{ borderTop: '1px solid #444' }}>
                                    {enrolledStudents.map((student) => (
                                        <tr key={student.id}>
                                            <td className="ps-4 py-3">
                                                <div className="d-flex align-items-center">
                                                    <div 
                                                        className="d-flex justify-content-center align-items-center text-white rounded-circle me-3 fw-bold shadow-sm"
                                                        style={{ width: '40px', height: '40px', fontSize: '0.9rem', backgroundColor: '#6200ea' }}
                                                    >
                                                        {getInitials(student.name)}
                                                    </div>
                                                    <div>
                                                        <span className="d-block fw-bold text-light">{student.name}</span>
                                                        <small className="text-secondary">ID: {student.id.toString().slice(-4)}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <a href={`mailto:${student.email}`} className="text-decoration-none" style={{ color: '#e0aaff' }}>
                                                    <i className="bi bi-envelope me-2"></i>
                                                    {student.email}
                                                </a>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
                
                <div className="card-footer py-3 border-0 text-end" style={{ backgroundColor: '#161625' }}>
                    <span className="text-secondary small">
                        Total enrolled: <strong className="text-light">{enrolledStudents.length}</strong> / {currentCourse?.capacity || 0}
                    </span>
                </div>
            </div>
        </div>
    );
};