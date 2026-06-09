import { createContext } from "react";
import type { Student } from "../models/Student";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { initialStudents } from "../data/InitialStudents";

//definimos qué pinta va a tener nuestro contexto, o sea, los datos y funciones que exporta
type StudentContextType = {
    students:Student[];
    addStudent:(student:Omit<Student, "id">)=>void;
    updateStudent:(student:Student)=>void;
    deleteStudent:(id:number)=>void;
}

//creamos el contexto vacío pero con el tipo que hemos definido arriba
export const StudentContext = createContext<StudentContextType>(
    {} as StudentContextType
);

//este es el componente que va a envolver a nuestra app para dar acceso a los estudiantes
export const StudentProvider = ({children}: {children:React.ReactNode})=>{

    //usamos nuestro hook personalizado para que los datos se guarden en el navegador y no se pierdan
    const[students, setStudents]=useLocalStorage<Student[]>("students",initialStudents);

    //función para añadir un estudiante nuevo, le ponemos un id basado en la fecha actual
    const addStudent = (student:Omit<Student, "id">)=>{
        const studentToAdd:Student = {...student, id:Date.now()};

        //actualizamos el estado añadiendo el nuevo al final del array
        setStudents(prev=>[...prev, studentToAdd]);
    }

    //función para editar un estudiante existente
    const updateStudent = (student:Student)=>{
        //recorremos la lista y si encontramos el id, lo cambiamos, si no, dejamos el que estaba
        setStudents(prev=>prev.map(s=>s.id === student.id ? student : s));
    }

    //función para borrar un estudiante
    const deleteStudent = (id:number)=>{
        //filtramos la lista y nos quedamos con todos menos con el que queremos borrar
        setStudents(prev=>prev.filter(s=>s.id !== id));
    }

    //devolvemos el proveedor con todos los datos y funciones accesibles para los componentes hijos
    return (
        <StudentContext.Provider value={{students, addStudent, updateStudent, deleteStudent}} >
            {children}
        </StudentContext.Provider>
    )

}