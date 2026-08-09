import './App.css'
import AppRoutes from "./routes/AppRoutes.jsx";
import Navbar from "./components/Navbar.jsx";
import {BrowserRouter} from "react-router-dom";
import Footer from "./components/Footer.jsx";
import fondo from "./assets/fondo.png";


function App() {


    return (


        <BrowserRouter>
            <div className="bg-cover bg-center bg-fixed  "
                 style={{backgroundImage: `url(${fondo})`}}>

                <Navbar/>
                <AppRoutes/>
                <Footer/>
            </div>


        </BrowserRouter>


    )
}

export default App
