import { StudentRow } from "./StudentRow";
import type { Student } from "../../models/Student"; 
import { useState, useMemo } from "react";

//definimos que este componente recibe una lista de estudiantes
interface StudentListProps {
    students: Student[];
}

//tipos para controlar por qué campo ordenamos y si es ascendente o descendente
type SortField = 'name' | 'email' | null;
type SortOrder = 'asc' | 'desc';

//componente que pinta la tabla completa de estudiantes
export const StudentList = ({ students }: StudentListProps) => {
    //estados para saber qué columna estamos ordenando y en qué dirección
    const [sortField, setSortField] = useState<SortField>(null);
    const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

    //función que cambia el orden: si ya estabas en esa columna, invierte el orden, si no, cambia de columna
    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('asc');
        }
    };

    //usamos useMemo para ordenar la lista solo cuando cambian los estudiantes o el criterio de ordenación
    const sortedStudents = useMemo(() => {
        //si no hay campo seleccionado devolvemos la lista tal cual
        if (!sortField) return students;
        
        //hacemos una copia del array y lo ordenamos comparando strings
        return [...students].sort((a, b) => {
            let aValue = a[sortField].toLowerCase();
            let bValue = b[sortField].toLowerCase();
            if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
            return 0;
        });
    }, [students, sortField, sortOrder]);

   //funcion para pintar de forma visual como se esta mostrando, si de forma ascendente o descendente
    const getSortIcon = (field: SortField) => {
        if (sortField !== field) return <i className="bi bi-arrow-down-up ms-1 opacity-50"></i>;
        return sortOrder === 'asc' 
            ? <i className="bi bi-arrow-up ms-1 text-white"></i> 
            : <i className="bi bi-arrow-down ms-1 text-white"></i>;
    };

    return (
        <div className="table-responsive">
            <table className="table table-dark table-hover align-middle mb-0" style={{ backgroundColor: '#1e1e2f' }}>
                <thead style={{ backgroundColor: '#240046' }}>
                    <tr>
                        <th 
                            className="py-3 ps-3 text-uppercase small text-light"
                            style={{ cursor: 'pointer', userSelect: 'none', backgroundColor: '#240046' }} 
                            onClick={() => handleSort('name')}
                        >
                            Name{getSortIcon('name')}
                        </th>
                        <th 
                            className="py-3 text-uppercase small text-light"
                            style={{ cursor: 'pointer', userSelect: 'none', backgroundColor: '#240046' }} 
                            onClick={() => handleSort('email')}
                        >
                            Email{getSortIcon('email')}
                        </th>
                        <th className="py-3 text-uppercase small text-light" style={{ backgroundColor: '#240046' }}>
                            Enrolled Course
                        </th>
                        <th className="py-3 text-end pe-3" style={{ backgroundColor: '#240046' }}>
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody style={{ borderTop: '1px solid #444' }}>
                    {sortedStudents.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="text-center text-secondary py-5">
                                <i className="bi bi-person-x fs-1 d-block mb-2"></i>
                                No students found
                            </td>
                        </tr>
                    ) : (
                        sortedStudents.map((student) => (
                            <StudentRow key={student.id} student={student} />
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};