
import AppRoutes from "./routes/AppRoutes.jsx";
import Navbar from "./components/Navbar.jsx";
import { BrowserRouter } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import fondo from "./assets/fondo.png";


function App() {


    return (


        <BrowserRouter>
            <div className="flex flex-col min-h-screen bg-cover bg-center bg-fixed  "
                style={{ backgroundImage: `url(${fondo})` }}>
                    <Navbar />
                <main className="flex-1  ">
                    
                    <AppRoutes />
                

                </main>
                    <Footer />


            </div>


        </BrowserRouter>


    )
}

export default App
