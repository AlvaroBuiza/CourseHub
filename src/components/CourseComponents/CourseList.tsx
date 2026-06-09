import { CourseRow } from "./CourseRow";
import type { CourseListProps } from "../../types";
import { useState, useMemo } from "react";

//definimos los tipos para controlar el ordenamiento de la tabla
type SortField = 'title' | 'instructor' | 'capacity' | null;
type SortOrder = 'asc' | 'desc';

//componente que recibe los cursos y se encarga de pintarlos y ordenarlos
export const CourseList = ({courses}: CourseListProps) => {
    //estados para saber qué columna está mandando y en qué dirección
    const [sortField, setSortField] = useState<SortField>(null);
    const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

    //función que gestiona el click en las cabeceras
    //si repites columna invierte el orden, si cambias empieza ascendente
    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('asc');
        }
    };

    //usamos useMemo para no reordenar el array en cada render si no ha cambiado nada importante
    const sortedCourses = useMemo(() => {
        //si no hay criterio de ordenación devolvemos la lista original
        if (!sortField) return courses;

        //hacemos una copia y ordenamos según el tipo de dato
        return [...courses].sort((a, b) => {
            let aValue: string | number = a[sortField];
            let bValue: string | number = b[sortField];

            //si son textos los pasamos a minúsculas para que la comparación sea justa
            if (typeof aValue === 'string' && typeof bValue === 'string') {
                aValue = aValue.toLowerCase();
                bValue = bValue.toLowerCase();
            }

            //lógica para ordenacion de forma asc o desc dependiende de como clicke el usuario
            if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
            return 0;
        });
    }, [courses, sortField, sortOrder]);

    //función auxiliar para pintar la flechita al lado del título de la columna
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
                            onClick={() => handleSort('title')}
                        >
                            Title{getSortIcon('title')}
                        </th>
                        <th 
                            className="py-3 text-uppercase small text-light"
                            style={{ cursor: 'pointer', userSelect: 'none', backgroundColor: '#240046' }} 
                            onClick={() => handleSort('instructor')}
                        >
                            Instructor{getSortIcon('instructor')}
                        </th>
                        <th 
                            className="py-3 text-uppercase small text-light"
                            style={{ cursor: 'pointer', userSelect: 'none', backgroundColor: '#240046' }} 
                            onClick={() => handleSort('capacity')}
                        >
                            Capacity{getSortIcon('capacity')}
                        </th>
                        <th className="py-3 text-end pe-3" style={{ backgroundColor: '#240046' }}>Actions</th>
                    </tr>
                </thead>
                <tbody style={{ borderTop: '1px solid #444' }}>
                    {sortedCourses.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="text-center text-secondary py-5">
                                <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                                No courses found
                            </td>
                        </tr>
                    ) : (
                        sortedCourses.map((course) => (
                            <CourseRow 
                                key={course.id} 
                                course={course}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}