import { NavLink } from "react-router";

// type AllowedPage = "/" | "/projects" | "/about" | "/components";

function NavBar() {
    return (
        <nav>
            <div className="logo-ct"></div>
            <ul>
                <li>
                    <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/projects"
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        Projects
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
                        About
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/components"
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        Components
                    </NavLink>
                </li>
            </ul>
            <div className="control-icons-ct"></div>
        </nav>
    );
}

export default NavBar;
