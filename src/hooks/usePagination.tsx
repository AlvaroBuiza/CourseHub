import { useState } from "react";

/*
    Hook personalizado que permite usar el paginador en cualquier tipo de componente
*/
export const usePagination = <T,>(data: T[], itemsPerPage: number = 5) => {
    
   //State para saber en que pagina nos encontramos ahora mismo dentro del paginador
    const [currentPage, setCurrentPage] = useState(1);

    //Calculamos el total de páginas necesarias dividiendo los datos entre los items por página
    const totalPages = Math.ceil(data.length / itemsPerPage);


    if (currentPage > totalPages && totalPages > 0) {
        setCurrentPage(totalPages);
    }

    //Calculamos en qué posición del array debemos empezar a cortar, es decir, desde donde debemos de coger los datos
    const startIndex = (currentPage - 1) * itemsPerPage;
    
    //Cortamos la lista original para quedarnos solo con los datos de la página actual
    const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);

    //Función para cambiar de página comprobando que sea un número válido
    const goToPage = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    //Devolvemos los datos cortados y las funciones necesarias para pintar el componente
    return {
        paginatedData,//los datos paginados
        currentPage,//la pagina actual
        totalPages,//El total de paginas
        goToPage//El metodo para poder desplazarnos entre paginas
    };
};