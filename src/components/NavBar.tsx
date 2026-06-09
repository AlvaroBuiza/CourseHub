import { Link, NavLink } from "react-router-dom";


export const NavBar = () => {
  return (
    
    <nav 
      className="navbar navbar-expand-lg navbar-dark shadow-sm mb-4"
      style={{ background: 'linear-gradient(90deg, #240046 0%, #3c096c 100%)' }}
    >
      <div className="container">
       
       
        <Link className="navbar-brand fw-bold text-uppercase tracking-wider" to="/">
          <i className="bi bi-mortarboard-fill me-2"></i>
          Academic Manager
        </Link>
        
       
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

       
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              
              <NavLink className="nav-link" to="/courses">
                Courses
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/students">
                Students
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};