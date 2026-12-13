import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";

function Navbar() {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                <div className="nestora-mark">
                    <span className="mark-left"></span>
                    <span className="mark-right"></span>
                </div>
                <span className="logo-text">Nestora</span>
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/gallery">Gallery</Link>
                <Link to="/preferences">Preferences</Link>
                <Link to="/features">Features</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </div>

            {currentUser && (
                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            )}
        </nav>
    );
}

export default Navbar;