import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <header className="navbar">
            <div className="shell navrow">
                <Link to="/" className="brand">
                    <span className="mark">{`{ }`}</span>
                    Snippet Vault
                </Link>

                <nav className="nav">
                    <NavLink to="/" className={({ isActive }) => isActive ? "link current" : "link"}>
                        Home
                    </NavLink>

                    <NavLink to="/snippets" className={({ isActive }) => isActive ? "link current" : "link"}>
                        My Snippets
                    </NavLink>

                    <NavLink to="/about" className={({ isActive }) => isActive ? "link current" : "link"}>
                        About
                    </NavLink>
                </nav>

                <Link to="/create" className="button primary">
                    Create Snippet
                </Link>
            </div>
        </header>
    );
}

export default Navbar;