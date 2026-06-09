import { useContext, useMemo, useState } from "react"
import { CourseContext } from "../../context/CourseContext"
import type { Course } from "../../models/Course";

/*
hook personalizado para filtrar los cursos por título o instructor
así no repetimos esta lógica en la vista
*/
export const useFilteredCourses = (initialFilter:string="")=>{

    //pillamos la lista de cursos global desde el contexto
    const { courses } = useContext(CourseContext);
    //estado para guardar lo que el usuario va escribiendo en el buscador
    const [filter,setFilter]=useState(initialFilter);

     //usamos useMemo para no estar filtrando todo el rato si no cambian los datos
     const filteredCourses: Course[] = useMemo(()=>{
        //recorremos el array y filtramos si coincide algo
        return courses.filter(p=>p.title.toLowerCase().
                        //comprobamos si el título tiene el texto que has escrito
                        includes(filter.toLocaleLowerCase()) ||
                        //o si el nombre del instructor tiene el texto que has escrito
                        p.instructor.toLocaleLowerCase().includes(filter.toLocaleLowerCase()));
    }, [courses, filter]); //solo se ejecuta si cambia la lista de cursos o el filtro

    //devolvemos los cursos ya filtraditos y la función para actualizar el buscador
    return {filteredCourses, filter, setFilter}

}