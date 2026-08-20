import {Route, Routes} from 'react-router-dom';
import Home from "../pages/Home.jsx";
import Proyect from "../pages/Proyect.jsx";
import Tecnologic from "../pages/Tecnologic.jsx";
import AboutMe from "../pages/AboutMe.jsx";
import DetailProyect from "../pages/DetailProyect.jsx";
import Contact from "../pages/Contact.jsx";


export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/proyect" element={<Proyect/>}/>
            <Route path="/tecnologics" element={<Tecnologic/>}/>
            <Route path="/aboutme" element={<AboutMe/>}/>
            <Route path="/contact" element={<Contact/>}></Route>
            <Route path="/projects/:id" element={<DetailProyect/>}/>


        </Routes>
    )
}
