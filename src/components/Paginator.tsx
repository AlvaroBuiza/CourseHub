import type { GenericPaginationProps } from "../types";

//componente genérico de paginación que recibe la página actual, el total y la función para cambiar
export default function GenericPagination({ 
    currentPage, 
    totalPages, 
    onPageChange,
    maxVisibleButtons = 5 
}: GenericPaginationProps) {

    //si solo hay una página o ninguna, no mostramos la barra de paginación
    if (totalPages <= 1) return null;

    /*
    lógica para calcular qué botones mostrar
    queremos que el botón activo esté centrado si es posible, al igual que si es el primero, el next este cerrado y asi...
    */
    //calculamos el inicio del rango restando la mitad de los botones visibles a la página actual
    const startPage = Math.max(1, currentPage - Math.floor(maxVisibleButtons / 2));
    
    //calculamos el final del rango asegurando que no nos pasemos del total de páginas
    const endPage = Math.min(totalPages, startPage + maxVisibleButtons - 1);
    
    //reajustamos el inicio por si estamos cerca del final y faltan botones para completar el máximo visible
    const adjustedStartPage = Math.max(1, endPage - maxVisibleButtons + 1);

    //creamos un array de números [1, 2, 3...] para poder mapearlos luego en los botones
    const pages = Array.from(
        { length: (endPage - adjustedStartPage) + 1 }, 
        (_, i) => adjustedStartPage + i
    );

    const btnStyle = {
        backgroundColor: '#2d2d44',
        color: '#e0e0e0',
        borderColor: '#444'
    };

    const activeBtnStyle = {
        backgroundColor: '#6200ea',
        color: '#fff',
        borderColor: '#6200ea'
    };

    return (
        <div className="d-flex justify-content-center align-items-center mt-4 gap-2">
            
            <button 
                className="btn btn-sm"
                style={btnStyle}
                disabled={currentPage === 1} 
                onClick={() => onPageChange(currentPage - 1)}
            >
                <i className="bi bi-chevron-left"></i> Prev
            </button>

            <div className="d-flex gap-1">
                {pages.map(pageNum => (
                    <button
                        key={pageNum}
                        className="btn btn-sm"
                        style={pageNum === currentPage ? activeBtnStyle : btnStyle}
                        onClick={() => onPageChange(pageNum)}
                    >
                        {pageNum}
                    </button>
                ))}
            </div>

            <button 
                className="btn btn-sm"
                style={btnStyle}
                disabled={currentPage === totalPages} 
                onClick={() => onPageChange(currentPage + 1)}
            >
                Next <i className="bi bi-chevron-right"></i>
            </button>
        </div>
    );
}