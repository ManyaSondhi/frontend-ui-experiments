function App() {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-5 fw-bold">
       Card-Based Layout Using Bootstrap
      </h2>

      <div className="row g-4">

        {/* Card 1 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm text-center">
            <img
              src="https://via.placeholder.com/300x180"
              className="card-img-top"
              alt="Card One"
            />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title fw-semibold">Card One</h5>
              <p className="card-text">
                This is a Bootstrap card implemented in React.
              </p>
              <button className="btn btn-primary mt-auto">
                Read More
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm text-center">
            <img
              src="https://via.placeholder.com/300x180"
              className="card-img-top"
              alt="Card Two"
            />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title fw-semibold">Card Two</h5>
              <p className="card-text">
                React and Bootstrap together make UI development easier and faster.
              </p>
              <button className="btn btn-success mt-auto">
                Explore
              </button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm text-center">
            <img
              src="https://via.placeholder.com/300x180"
              className="card-img-top"
              alt="Card Three"
            />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title fw-semibold">Card Three</h5>
              <p className="card-text">
                Bootstrap grid system makes layouts fully responsive.
              </p>
              <button className="btn btn-danger mt-auto">
                Details
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
