import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import MainLayout from "./pages/MainLayout.tsx";
import Home from "./pages/Home.tsx";
import Projects from "./pages/Projects.tsx";
import About from "./pages/About.tsx";
import Components from "./pages/Components.tsx";
import "./App.css";

function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route element={<MainLayout />}>
                        <Route index element={<Home />} />
                        <Route path="about" element={<About />} />
                        <Route path="projects" element={<Projects />} />
                        <Route path="components" element={<Components />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
