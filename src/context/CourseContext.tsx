import { createContext } from "react";
import type { Course } from "../models/Course"
import { useLocalStorage } from "../hooks/useLocalStorage";
import { initialCourses } from "../data/InitialCourses";

//definimos qué va a llevar nuestro contexto, la lista de cursos y las funciones para tocarlos
type CourseContextType = {
    courses:Course[];
    addCourse:(course:Omit<Course, "id">)=>void;
    updateCourse:(course:Course)=>void;
    deleteCourse:(id:number)=>void;
}

//creamos el contexto inicial, lo ponemos vacío y le decimos a ts que confíe en nosotros
export const CourseContext = createContext<CourseContextType>(
    {} as CourseContextType
);

//el componente proveedor que va a envolver la aplicación para que todos vean los cursos
export const CourseProvider = ({children}: {children:React.ReactNode})=>{

    //usamos el hook de localstorage para que los cursos no se borren al refrescar la página
    const[courses, setCourses]= useLocalStorage<Course[]>("courses",initialCourses);

    //función para crear un curso nuevo, le generamos un id único con la fecha
    const addCourse = (course: Omit<Course, "id">)=>{
        const courseToAdd: Course = {...course, id:Date.now()};

        //lo añadimos a la lista existente sin perder lo anterior
        setCourses(prev=>[...prev, courseToAdd]);
        
    }

    //función para actualizar un curso que ya existe
    const updateCourse = (course:Course)=>{
       
        //recorremos la lista, si el id coincide lo actualizamos, si no, lo dejamos quieto
        setCourses(prev=>prev.map(c=>c.id === course.id ? course : c));
        
    }

    //función para borrar un curso por su id
    const deleteCourse = (id:number)=>{
        //filtramos la lista para que se queden todos menos el que queremos borrar
        setCourses(prev=>prev.filter(c=>c.id !== id));
    }

    //devolvemos el componente provider con todas las funciones y datos listos para usar
    return(
        <CourseContext.Provider value={{courses, addCourse, updateCourse, deleteCourse}}>
            {children}
        </CourseContext.Provider>
    )

}