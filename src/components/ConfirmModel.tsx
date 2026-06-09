interface Props {
    show: boolean;
    title: string;
    text: string;
    name: string;
    onAction: () => void;
    onCancel: () => void;
}

//componente reutilizable para pedir confirmación antes de borrar algo importante
//es decir, este componente es uno el cual utilizamos para poder confirmar acciones dentro de nuestra aplicacion,
//en este caso lo usamos para haer los eliminados dentro de nuestra aplicación sin problemas
const ConfirmModal = ({ show, name, onCancel, onAction, title, text }: Props) => {
    
    //si la propiedad show es falsa, devolvemos null para no renderizar nada en el dom
    if (!show) return null;

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0" style={{ backgroundColor: '#1e1e2f', color: '#e0e0e0' }}>
                    
                    <div className="modal-header border-secondary">
                        <h5 className="modal-title fw-bold text-danger">
                            <i className="bi bi-exclamation-triangle-fill me-2"></i>
                            {title}
                        </h5>
                        <button 
                            className="btn-close btn-close-white"
                            type="button"
                            onClick={onCancel}
                        ></button>
                    </div>
                    
                    <div className="modal-body">
                        <p className="fs-5">{text}</p>
                        {name && <p className="fw-bold text-light">{name}</p>}
                    </div>

                    <div className="modal-footer border-secondary">
                        <button className="btn btn-secondary" onClick={onCancel}>
                            Cancel
                        </button>
                        <button className="btn btn-danger" onClick={onAction}>
                            Confirm Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ConfirmModal;