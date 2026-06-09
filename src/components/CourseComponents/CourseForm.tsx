import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { CourseContext } from "../../context/CourseContext";
import type { Course } from "../../models/Course";

//página reutilizable para crear o editar cursos según si recibimos un id
export const CourseFormPage = () => {

    //sacamos los parámetros de la url para ver si hay un id
    const { id } = useParams();
    const navigate = useNavigate();
    //traemos las funciones del contexto para poder guardar los cambios
    const {courses, addCourse, updateCourse} = useContext(CourseContext);

    //estado inicial del formulario
    const [formData, setFormData] = useState<Course>({
        id:0,
        title:"",
        instructor:"",
        capacity:0
    });

    //estado para gestionar los errores de cada campo
    const [errors, setErrors] = useState<{
        title?: string;
        instructor?: string;
        capacity?: string;
    }>({});

    useEffect(()=>{
        if(id){
            const courseToEdit = courses.find(c => c.id === Number(id));
            if (courseToEdit) setFormData(courseToEdit);
        }
    }, [id, courses])
    
    //función para validar que los datos sean correctos antes de guardar
    const validateField = (name: string, value: string | number): string | undefined => {
        let error: string | undefined = undefined;
        switch (name) {
            case "title":
                const stringVal = String(value);
                //título obligatorio y con longitud mínima
                if (!stringVal.trim()) error = "Title is required";
                else if (stringVal.length < 3) error = "Title must be at least 3 characters long";
                else {
                    const duplicate = courses.find(c => 
                        c.title.toLowerCase() === stringVal.trim().toLowerCase() && 
                        c.id !== Number(id)
                    );
                    if (duplicate) error = "A course with this title already exists";
                }
                break;
            case "instructor":
                const instrVal = String(value);
                //instructor obligatorio y con longitud mínima
                if (!instrVal.trim()) error = "Instructor name is required";
                else if (instrVal.length < 3) error = "Name must be at least 3 characters long";
                break;
            case "capacity":
                const numVal = Number(value);
                //la capacidad debe ser un número positivo y entero
                if (!value) error = "Capacity is required";
                else if (numVal <= 0) error = "Capacity must be greater than 0";
                else if (!Number.isInteger(numVal)) error = "Capacity must be a whole number";
                break;
        }
        return error;
    };
    
    //manejador para actualizar el estado cuando el usuario escribe
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        //actualizamos el valor asegurándonos de que la capacidad sea un número
        setFormData(prev => ({ ...prev, [name]: name === "capacity" ? Number(value) : value }));
        //validamos al momento para mostrar errores en tiempo real
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
    };

   //función que se ejecuta al darle al botón de guardar
   const handleSubmit = () => {
        //validamos todos los campos de golpe por si acaso
        const titleError = validateField("title", formData.title);
        const instrError = validateField("instructor", formData.instructor);
        const capError = validateField("capacity", formData.capacity);

        //si hay algún fallo paramos aquí
        if (titleError || instrError || capError) {
            setErrors({ title: titleError, instructor: instrError, capacity: capError });
            return;
        }
        //si tenemos id es una edición, si no, creamos uno nuevo
        if (id) updateCourse(formData);
        else addCourse(formData);
        //volvemos a la lista de cursos
        navigate("/courses");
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
                    {id ? "Edit Course" : "New Course"}
                </h3>
                
                <div className="mb-3">
                    <label className="form-label text-light">Title</label>
                    <input 
                        type="text" 
                        name="title"
                        className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                        style={inputStyle}
                        placeholder="Ex: Advanced React"
                        value={formData.title}
                        onChange={handleChange}
                    />
                    {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                </div>
                
                <div className="mb-3">
                    <label className="form-label text-light">Instructor</label>
                    <input 
                        type="text" 
                        name="instructor"
                        className={`form-control ${errors.instructor ? 'is-invalid' : ''}`}
                        style={inputStyle}
                        placeholder="Ex: Alan Turing"
                        value={formData.instructor}
                        onChange={handleChange}                        
                    />
                    {errors.instructor && <div className="invalid-feedback">{errors.instructor}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label text-light">Capacity</label>
                    <input 
                        type="number" 
                        name="capacity"
                        className={`form-control ${errors.capacity ? 'is-invalid' : ''}`}
                        style={inputStyle}
                        value={formData.capacity}
                        onChange={handleChange}
                        min="1" 
                    />
                    {errors.capacity && <div className="invalid-feedback">{errors.capacity}</div>}
                </div>

                <div className="d-flex gap-2 justify-content-end mt-4">
                    <button 
                        type="button" 
                        className="btn btn-outline-secondary text-light" 
                        onClick={() => navigate("/courses")}
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleSubmit} 
                        className="btn text-white"
                        style={{ backgroundColor: '#6200ea' }}
                    >
                        {id ? "Save Changes" : "Add Course"}
                    </button>
                </div>
            </div>
        </div>
    );
}