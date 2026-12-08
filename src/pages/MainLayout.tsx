import { Outlet, useLocation } from "react-router";
import NavBar from "../components/NavBar.tsx";

function MainLayout() {
    const location = useLocation();
    console.log(location);

    return (
        <>
            <div className="nav-layout-ct">
                <NavBar activePage={location.pathname} />
            </div>
            <div className="main-layout-ct">
                <Outlet />
            </div>
        </>
    );
}

export default MainLayout;
