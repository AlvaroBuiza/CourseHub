import { useNavigate, useParams } from "react-router-dom";
import { useFilteredStudents } from "../hooks/StudentsHooks/useFilteredStudents";
import Searcher from "../components/Searcher";
import { StudentList } from "../components/StudentComponents/StudentList";
import { usePagination } from "../hooks/usePagination";
import GenericPagination from "../components/Paginator";


const StudentsPage = () => {
    const navigate = useNavigate();//para poder navegar mediante el routing
    const { courseName } = useParams(); //parametro de la url para saber si tenemos que filtrar por un curso específico
    const { filteredStudents, filter, setFilter } = useFilteredStudents(courseName);//usamos nuestro hook personalizado pasandole el curso
    //para obtener la lista filtrada, del cual cojemos los estudiantes filtrados, el filter que es el texto por el cual se filtra y el metodo de set filter
    //para poder establecer el mismo
    
    const { //le pasamos la lista de los studiantes filtrados con el numero maximo de estudiantes que queremos que muestre para poder usar el paginador y todos sus datos que nos devuelve
        paginatedData, 
        currentPage, 
        totalPages, 
        goToPage 
    } = usePagination(filteredStudents, 5); //de este obtenemos los datos paginados, la pagina actual,
    //El total de paginas y el metodo para poder desplazarnos entre paginas 

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="display-6 fw-bold" style={{ color: '#9d4edd' }}>
                        {courseName ? `Students: ${courseName}` : "Students"}
                    </h2>
                </div>
                {/*Boton para poder añadir un nuevo estudiante  */}
                <button 
                    className="btn btn-lg text-white shadow-sm"
                    style={{ backgroundColor: '#6200ea' }}
                    onClick={() => navigate("/students/new")}
                >
                    <i className="bi bi-person-plus-fill me-2"></i> Add Student
                </button>
            </div>

            <div className="mb-4 w-100">
                {/* Componente generico que usamos como input para el filtrado */}
                <Searcher search={filter} setSearch={setFilter} text="Search by name, email or course..." />
            </div>

            <div className="card border-0 shadow-sm" style={{ backgroundColor: '#1e1e2f' }}>
                <div className="card-body p-0">
                    {/* componente que muestra la lista de los estudiantes paginados */}
                    <StudentList students={paginatedData} />
                </div>
            </div>

            {/* por ultimo el componente generico para el paginador que recibe los datos del hook personalizado */}
            <GenericPagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
            />
        </div>
    );
}

export default StudentsPage;