import { Link } from "react-router-dom";


function Nav() {
  return (
    <div>
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <h3 className="" >On Presence</h3>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link text-dark fs-4" aria-current="page" to="/home">Home</Link>
        </li>
        <li className="nav-item justify-content-end">
          <Link className="nav-link text-dark fs-4" to="/about">About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-dark fs-4" to="/articles">Blog</Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
</div>
   
  );
}
export default Nav;