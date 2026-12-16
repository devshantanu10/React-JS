
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">StudentsHub</h2>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Students</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
