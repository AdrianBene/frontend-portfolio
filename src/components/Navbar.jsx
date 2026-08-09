import {Link} from "react-router-dom";
import {useState} from "react";


export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="pt-5 w-full font-mono text-white bg-linear-to-r from-black/80 to-transparent">
            <div className="flex justify-between items-center px-4 md:px-8 lg:px-20">

                {/* Logo */}
                <div>
                    <Link to="/">
                        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold bg-linear-to-r from-white via-purple-700 bg-clip-text text-transparent">
                            &lt;Adrián Dev/&gt;
                        </h1>
                    </Link>
                </div>

                {/* Menú Desktop */}
                <div className="hidden md:block">
                    <ul className="flex gap-6 lg:gap-8">
                        <Link
                            to="/proyect"
                            className="relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full"
                        >
                            Proyectos
                        </Link>

                        <Link
                            to="/tecnologics"
                            className="relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full"
                        >
                            Tecnologías
                        </Link>

                        <Link
                            to="/aboutme"
                            className="relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full"
                        >
                            Sobre mí
                        </Link>

                        <Link
                            to="/contact"
                            className="relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full"
                        >
                            Contacto
                        </Link>
                    </ul>
                </div>

                {/* Botón Hamburguesa */}
                {/*creamos el desplegable y le decimos que sea invisible hasta que la pantalla este por debajo del tamaño que queramos*/}
                <button
                    className="md:hidden text-3xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Menú Mobile */}
            {/*CONDICIONAL PARA QUE AL CAMBIAR A TRUE O FALSE SE ESCONDA O SALGA EL MENU*/}
            <div
                // aqui le damos el menu desplegado en caso de que se use el boton, si esta en false el tamño es 0 si es true se desplega
                className={`md:hidden overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-96 mt-4" : "max-h-0"
                }`}
            >
                <ul className="flex flex-col items-center gap-4 pb-4">
                    <Link to="/proyect" onClick={() => setIsOpen(false)}>
                        Proyectos
                    </Link>

                    <Link to="/tecnologics" onClick={() => setIsOpen(false)}>
                        Tecnologías
                    </Link>

                    <Link to="/aboutme" onClick={() => setIsOpen(false)}>
                        Sobre mí
                    </Link>

                    <Link to="/contact" onClick={() => setIsOpen(false)}>
                        Contacto
                    </Link>
                </ul>
            </div>
        </nav>
    )
}