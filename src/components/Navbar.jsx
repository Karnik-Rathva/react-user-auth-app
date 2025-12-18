import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    // Check if user is logged in
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    const handleLogout = () => {
        localStorage.removeItem("loggedInUser");
        navigate("/");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    AccountApp
                </Link>

                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav ms-auto">
                        {!loggedInUser ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/">
                                        Login
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">
                                        Register
                                    </Link>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/profile">
                                        Profile
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <button
                                        className="btn btn-outline-light btn-sm ms-2"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
