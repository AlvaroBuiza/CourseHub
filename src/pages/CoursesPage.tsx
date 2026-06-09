import { useNavigate } from "react-router-dom";
import { CourseList } from "../components/CourseComponents/CourseList";
import Searcher from "../components/Searcher";
import { useFilteredCourses } from "../hooks/CourseHooks/useFilteredCourses";
import { usePagination } from "../hooks/usePagination"; 
import GenericPagination from "../components/Paginator";


const CoursesPage = () => {

   const navigate = useNavigate();//para poder navegar mediante el routing, en este caso para poder ir hacia el crear un curso mediante rutas
   const { filteredCourses, filter, setFilter } = useFilteredCourses();//Uso del nuestro hook personalizado el cual ya nos da
   //toda la lógica necesaria para poder filtrar los cursos
   
   /*
   Usamos nuestro hook personaliazado el cual nos da todo lo que necesitamos
   para poder usar el paginador dentro de nuestra página, la página actual,
   el total de paginas, el metodo para poder movernos entre paginas y los datos paginados, indicandole
   que le damos los cursos filtrados y que queremos que muestre un máximo de 5 cursos por página
   */
   const { 
       paginatedData, 
       currentPage, 
       totalPages, 
       goToPage 
   } = usePagination(filteredCourses, 5); 

    return (
        <div className="container">
           
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="display-6 fw-bold" style={{ color: '#9d4edd' }}>Courses</h2>
                </div>
                {/* Boton para añadir un nuevo curso */}
                <button 
                    className="btn btn-lg text-white shadow-sm"
                    style={{ backgroundColor: '#6200ea' }}
                    onClick={() => navigate("/courses/new")}
                >
                    Add Course
                </button>
            </div>

            <div className="mb-4 w-100">
                {/* Usamos el hook personalizado para los filtrados, es un input el cual recibe el filter, que es el texto
                de filtrado, el setFilter, para establecerlo y por ultimo un text para que lo muestre en pantalla
                como placeholder */}
                 <Searcher search={filter} setSearch={setFilter} text="Search by title..." />
            </div>

            <div className="card border-0 shadow-sm" style={{ backgroundColor: '#1e1e2f' }}>
                <div className="card-body p-0">
                   {/* Componente para mostarr todos los cursos al cual  le pasamos la coleccion de cursos paginados */}
                    <CourseList courses={paginatedData} />
                </div>
            </div>

            {/* Por último el paginador dinámico al cual le pasamos la página actual, el total de paginas y el metodo
            para desplazarnos entre paginas cuyos datos los cogemos del hook personalizado de UsePagination              */}
            <GenericPagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
            />
        </div>
    );
}

export default CoursesPage;