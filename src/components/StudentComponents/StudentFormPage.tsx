import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { StudentContext } from "../../context/StudentContext";
import { CourseContext } from "../../context/CourseContext";
import type { Student } from "../../models/Student";


export const StudentFormPage = () => {
    
    //sacamos el id de la url para saber si estamos editando
    const { id } = useParams();
    const navigate = useNavigate();//para poder realizar la navegación

    //necesitamos el contexto de estudiantes para guardar y el de cursos para el desplegable
    const { students, addStudent, updateStudent } = useContext(StudentContext);
    const { courses } = useContext(CourseContext); 

    //estado inicial del formulario, vacío por defecto
    const [formData, setFormData] = useState<Student>({
        id: 0,
        name: "",
        email: "",
        courseId: 0 
    });

    //estado para controlar los errores de validación de cada campo
    const [errors, setErrors] = useState<{
        name?: string;
        email?: string;
        courseId?: string;
    }>({});

    //si hay un id en la url, buscamos al estudiante y rellenamos el formulario
    useEffect(() => {
        if (id) {
            const studentToEdit = students.find(s => s.id === Number(id));
            if (studentToEdit) setFormData(studentToEdit);
        }
    }, [id, students]);

    
    //función que comprueba si los datos son correctos
    const validateField = (name: string, value: string | number): string | undefined => {
        let error: string | undefined = undefined;
        
        switch (name) {
            case "name":
                const nameVal = String(value);
                //comprobamos que no esté vacío y que tenga al menos 3 letras
                if (!nameVal.trim()) error = "Name is required";
                else if (nameVal.length < 3) error = "Name must be at least 3 characters long";
                break;
            case "email":
                const emailVal = String(value);
                //expresión regular para validar emails
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                
                if (!emailVal.trim()) error = "Email is required";
                else if (!emailRegex.test(emailVal)) error = "Invalid email format";
                else {
                    //comprobamos que el email no esté repetido, excluyendo al propio usuario si editamos
                    const duplicate = students.find(s => 
                        s.email.toLowerCase() === emailVal.toLowerCase() && 
                        s.id !== Number(id)
                    );
                    if (duplicate) error = "Email already registered";
                }
                break;
           
        }
        return error;
    };

    //manejador para cuando escribimos en los inputs
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        //actualizamos el estado y convertimos a número si es el id del curso
        setFormData(prev => ({ ...prev, [name]: name === "courseId" ? Number(value) : value }));
        
        //validamos al momento para dar los errores si hay de forma rapida al usuario
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
    };

    //manejador para cuando enviamos el formulario
    const handleSubmit = () => {
        //volvemos a validar todo por seguridad
        const nameError = validateField("name", formData.name);
        const emailError = validateField("email", formData.email);
        const courseError = validateField("courseId", formData.courseId);

        //si hay errores no enviamos nada
        if (nameError || emailError || courseError) {
            setErrors({ name: nameError, email: emailError, courseId: courseError });
            return;
        }
        
        //si tenemos id actualizamos, si no, creamos uno nuevo
        if (id) updateStudent(formData);
        else addStudent(formData);
        
        //volvemos a la lista
        navigate("/students");
    };

    
    const inputStyle = {
        backgroundColor: '#2d2d44',
        border: '1px solid #444',
        color: '#fff'
    };

    return (
        <div className="container mt-5">
            <div className="card shadow-lg p-4 border-0" style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#1e1e2f' }}>
                <h3 className="mb-4 text-center fw-bold" style={{ color: '#9d4edd' }}>
                    {id ? "Edit Student" : "New Student"}
                </h3>
                
                <div className="mb-3">
                    <label className="form-label text-light">Full Name</label>
                    <input 
                        type="text" 
                        name="name"
                        className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        style={inputStyle}
                        placeholder="Ex: Jane Doe"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
                
                <div className="mb-3">
                    <label className="form-label text-light">Email Address</label>
                    <input 
                        type="email" 
                        name="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        style={inputStyle}
                        placeholder="Ex: jane@example.com"
                        value={formData.email}
                        onChange={handleChange}                        
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label text-light">Assign to Course</label>
                    <select 
                        name="courseId"
                        className={`form-select ${errors.courseId ? 'is-invalid' : ''}`}
                        style={inputStyle}
                        value={formData.courseId}
                        onChange={handleChange}
                    >
                        <option value="0" style={{color: '#aaa'}}>Select a course...</option>
                        {courses.map(course => (
                            <option key={course.id} value={course.id}>
                                {course.title} (Cap: {course.capacity})
                            </option>
                        ))}
                    </select>
                    {errors.courseId && <div className="invalid-feedback">{errors.courseId}</div>}
                    {courses.length === 0 && (
                        <div className="form-text text-danger">
                            No courses available. Please create a course first.
                        </div>
                    )}
                </div>

                <div className="d-flex gap-2 justify-content-end mt-4">
                    <button 
                        type="button" 
                        className="btn btn-outline-secondary text-light" 
                        onClick={() => navigate("/students")}
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleSubmit} 
                        className="btn text-white"
                        style={{ backgroundColor: '#6200ea' }}
                    >
                        {id ? "Save Changes" : "Add Student"}
                    </button>
                </div>
            </div>
        </div>
    );
};