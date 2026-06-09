import { useContext, useMemo, useState } from "react";
import { StudentContext } from "../../context/StudentContext";
import { CourseContext } from "../../context/CourseContext"; 
import type { Student } from "../../models/Student";

/*
    Hook personalizado para gestionar la búsqueda de estudiantes,
    permite buscar por Nombre, Email o el Nombre del Curso al que pertenecen
*/
export const useFilteredStudents = (initialFilter: string = "") => {
    
    //Consumimos el contexto de estudiantes porque es la lista que vamos a filtrar
    const { students } = useContext(StudentContext);
    
    
    //Los estudiantes solo tienen courseId, así que necesitamos la lista 
    //de cursos para poder traducir ese ID al Título del curso y buscar por él
    const { courses } = useContext(CourseContext); 
    
    //Estado local para guardar lo que el usuario escribe en la barra de búsqueda
    const [filter, setFilter] = useState(initialFilter);

    
    //Esta función de filtrado solo se ejecutará si cambia la lista de alumnos, 
    //la lista de cursos o el texto del filtro
    const filteredStudents: Student[] = useMemo(() => {
        
        //Si el buscador está vacío, devolvemos todos los alumnos directamente
        if (!filter) return students;

        //Convertimos el texto a minúsculas para hacer la búsqueda 
        const lowerFilter = filter.toLowerCase();

        return students.filter(student => {
            
            //Buscamos coincidencias directas en las propiedades del estudiante, en este caso
            //si coincide con el nombre o el email del alumno
            const matchesNameOrEmail = 
                student.name.toLowerCase().includes(lowerFilter) || 
                student.email.toLowerCase().includes(lowerFilter);

            // Primero, encontramos el objeto Curso completo usando el ID que tiene el alumno
            const studentCourse = courses.find(c => c.id === student.courseId);
            
            //Si encontramos el curso, comprobamos si su titulo contiene el texto buscado
            const matchesCourseTitle = studentCourse?.title.toLowerCase().includes(lowerFilter);

            //por ultimo lo devolvemos si coinciden alguna de las comprobaciones
            return matchesNameOrEmail || matchesCourseTitle;
        });

    }, [students, courses, filter]); // Array de dependencias para el useMemo

    // Devolvemos la lista ya filtrada y los controles para el input de búsqueda
    return { filteredStudents, filter, setFilter };
};