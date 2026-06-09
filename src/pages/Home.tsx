const Home = () => {

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden" style={{ backgroundColor: '#1e1e2f' }}>
              
              <div 
                className="card-header text-center py-5 border-0" 
                style={{ 
                  background: 'linear-gradient(135deg, #3c096c 0%, #7b2cbf 100%)', 
                  color: 'white'
                }}
              >
                <h1 className="display-4 fw-bold mb-0">Academic Portal</h1>
                <p className="lead opacity-75 mt-2">Excellence in Education Management</p>
              </div>

              <div className="card-body p-5 text-center">
                <h2 className="h4 text-light mb-4">Welcome Back</h2>
                <p className="card-text text-secondary fs-5 mb-5">
                  Manage your courses and students efficiently with our platform.
                  Select an option from the navigation bar to get started.
                </p>
              </div>
              
              <div className="card-footer text-center py-3 border-0" style={{ backgroundColor: '#161625' }}>
                <small className="text-secondary">© 2026 Academic Manager System</small>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
  
};

export default Home;