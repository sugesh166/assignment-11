import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ backgroundColor: "#eee", padding: "10px" }}>
      <Link to="/" style={{ margin: "0 10px" }}>Home</Link>
      <Link to="/about" style={{ margin: "0 10px" }}>About</Link>
      <Link to="/user/101" style={{ margin: "0 10px" }}>User 101</Link>
    </nav>
  );
};

export default Navbar;

