import {Route, Routes} from 'react-router-dom';
import Home from "../pages/Home.jsx";
import Project from "../pages/Project.jsx";
import Technologies from "../pages/Technologies.jsx";
import AboutMe from "../pages/AboutMe.jsx";
import DetailProyect from "../pages/DetailProyect.jsx";
import Contact from "../pages/Contact.jsx";
import Dashboard from '../pages/Dashboard.jsx';


export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/proyect" element={<Project/>}/>
            <Route path="/tecnologics" element={<Technologies/>}/>
            <Route path="/aboutme" element={<AboutMe/>}/>
            <Route path="/contact" element={<Contact/>}></Route>
            <Route path="/projects/:id" element={<DetailProyect/>}/>
            <Route path="/dashboard" element={<Dashboard/>}></Route>


        </Routes>
    )
}
