import {MoveRight, NotebookPen} from "lucide-react";
import {Link} from "react-router-dom";
import {useState} from "react";

export default function Proyect() {

    const [proyects, setProyects] = useState([
        {
            id: 1,
            name: "TaskDoIt",
            description: "Mi app web de gestor de tareas te permite organizar " +
                "tu día a día de forma sencilla: crea, edita.",
            portal: "Photo",
            tecnologies: ["React", "Tailwind", "Springboot", "JavaScript"]
        },
        {
            id: 2,
            name: "SchoolApp",
            description: "Mi app web de gestor de cursos.",
            portal: "Photo",
            tecnologies: ["Angular", "Css", "Springboot", "JavaScript"]
        },
        {
            id: 3,
            name: "SchoolApp",
            description: "Mi app web de gestor de cursos.",
            portal: "Photo",
            tecnologies: ["Angular", "Css", "Springboot", "JavaScript"]
        },
        {
            id: 3,
            name: "SchoolApp",
            description: "Mi app web de gestor de cursos.",
            portal: "Photo",
            tecnologies: ["Angular", "Css", "Springboot", "JavaScript"]
        },
        {
            id: 4,
            name: "SchoolApp",
            description: "Mi app web de gestor de cursos.",
            portal: "Photo",
            tecnologies: ["Angular", "Css", "Springboot", "JavaScript"]
        }

    ]);


    return (
        <div className="bg-linear-to-r from-black/80 to-transparent text-gray-400 font-mono">

            {/* CABECERA */}
            <div className="text-center flex flex-col gap-2 max-w-3xl mx-auto px-6 py-10">

                <h3 className="uppercase bg-linear-to-r from-blue-400 via-purple-700 bg-clip-text text-transparent">
                    Mis trabajos
                </h3>

                <h1 className="font-bold text-white text-3xl sm:text-4xl lg:text-5xl">
                    Proyectos destacados
                </h1>

                <p className="leading-relaxed text-sm sm:text-base">
                    Algunos de los proyectos en los que he trabajado, aplicando buenas
                    prácticas y tecnologías modernas para crear soluciones eficientes y
                    escalables.
                </p>

            </div>

            {/* CONTENEDOR PROYECTOS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 px-4 sm:px-8 lg:px-12 pb-10">

                {proyects.map((proyect, index) => (

                    <Link
                        key={proyect.id || index}
                        to={`/proyect/${proyect.id}`}
                        className="flex justify-center"
                    >

                        {/* CARTA */}
                        <div
                            className="
                    w-full
                    max-w-[340px]
                    transition-all
                    duration-300
                    hover:scale-105
                    bg-slate-950/80
                    border
                    border-indigo-500/20
                    rounded-3xl
                    shadow-lg
                    shadow-indigo-500/10
                    overflow-hidden
                    "
                        >

                            {/* IMAGEN */}
                            <div>
                                <img
                                    className="rounded-lg object-cover w-[90%] h-52 sm:h-60 mx-auto pt-5"
                                    src="/src/assets/taskapp.jpg"
                                    alt={proyect.name}
                                />
                            </div>

                            {/* CONTENIDO */}
                            <div className="w-[90%] mt-5 mx-auto">

                                <h1 className="text-white font-bold text-lg flex items-center gap-2 mb-5">
                                    <NotebookPen size={20}/>
                                    {proyect.name}
                                </h1>

                                <p className="text-xs sm:text-sm">
                                    {proyect.description}
                                </p>

                                {/* TECNOLOGÍAS */}
                                <div className="mt-5 mb-5 flex flex-wrap gap-2">

                                    {proyect.tecnologies.map((tecnologie, index) => (

                                        <span
                                            key={index}
                                            className="
                                    px-2
                                    py-1
                                    text-xs
                                    bg-slate-950/80
                                    border
                                    border-indigo-500/20
                                    rounded-lg
                                    shadow-lg
                                    shadow-indigo-500/10
                                    "
                                        >
                                    {tecnologie}
                                </span>

                                    ))}

                                </div>

                                {/* FOOTER */}
                                <div className="flex justify-between items-center mb-4 mt-4 text-xs">

                                    <div
                                        className="flex items-center gap-2 bg-gradient-to-r from-blue-400 via-purple-700 bg-clip-text text-transparent">

                                        <span>Ver proyecto</span>

                                        <MoveRight
                                            color="#863c83"
                                            strokeWidth={1}
                                            size={16}
                                        />

                                    </div>

                                    <img
                                        className="bg-white rounded-full w-5 h-5"
                                        src="/src/assets/github.png"
                                        alt="GitHub"
                                    />

                                </div>

                            </div>

                        </div>

                    </Link>

                ))}

            </div>

        </div>
    )
}