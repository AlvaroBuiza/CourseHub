import type { SearcherProps } from "../types";

//componente visual del buscador, recibe el estado y el texto del placeholder desde el padre
//este componente sirve para poner el input en los pages para poder hacer filtrado en los padres sin necesidad
//de volver a escribir este componente de nuevo, es decir, reutilizable
export default function Searcher({ search, setSearch, text }: SearcherProps) {
    return (
        <>
            
            <style>{`
                .custom-search-input::placeholder {
                    color: #b3b3cc !important;
                    opacity: 1;
                }
                .custom-search-input:focus {
                    background-color: #383855 !important;
                    color: white !important;
                }
            `}</style>

            <div className="input-group shadow-sm"> 
                <span 
                    className="input-group-text border-0"
                    style={{ backgroundColor: '#2d2d44', color: '#b3b3cc' }}
                >
                    <i className="bi bi-search"></i>
                </span>

                <input
                    type="text"
                    className="form-control border-0 text-white custom-search-input" 
                    placeholder={text}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ 
                        backgroundColor: '#2d2d44', 
                        boxShadow: 'none',
                        height: '50px', 
                        fontSize: '1.1rem'
                    }} 
                />
            </div>
        </>
    )
}