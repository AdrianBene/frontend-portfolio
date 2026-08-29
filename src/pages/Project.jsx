import { MoveRight, NotebookPen } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import github from "../assets/github.png";


export default function Project() {

    const [project, setProyects] = useState([]);
    const [technologies, setTechnologies] = useState([]);


    useEffect(() => {
        const getProyect = async () => {
            try {
                const response = await fetch("http://localhost:8080/api/projects");

                if (!response.ok) {
                    throw new Error("Error al obtener los projectos")
                }
                const data = await response.json();
                setProyects(data);

            } catch (error) {
                console.log(error)
            }


        }
        const getTechnologies = async () => {
            const response = await fetch("http://localhost:8080/api/technologies");
            const data = await response.json();
            setTechnologies(data);

        }
        getTechnologies();
        getProyect();


    }, [])

    if (project.length <= 0) {
        return (

            <p className="text-white text-center">Cargando proyectos...</p>
        )
    }
   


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

                {project.map((project) => (


                    <Link
                        key={project.id}
                        to={`/projects/${project.id}`}
                        className="flex justify-center"
                    >

                        {/* CARTA */}
                        <div
                            className="
                    w-full
                    max-w-85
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
                                {
                                   project.images?.length > 0 ? (
                                     <img
                                    className="rounded-lg object-cover w-[90%] h-52 sm:h-60 mx-auto pt-5"
                                    src={project.images[0].image}
                                    alt={project.name}
                                />

                                   ) : ( 
                                    
                                    <p className="text-3xl flex items-center justify-center rounded-lg object-cover w-[90%] h-52 sm:h-60 mx-auto pt-5">No hay imagenes</p>
                                   )
                                }
                               

                            </div>

                            {/* CONTENIDO */}
                            <div className="w-[90%] mt-5 mx-auto">

                                <h1 className="text-white font-bold text-lg flex items-center gap-2 mb-5">
                                    <NotebookPen size={20} />
                                    {project.name}

                                </h1>

                                <p className="text-xs sm:text-sm">
                                    {project.description}
                                </p>

                                {/* TECNOLOGÍAS */}
                                <div className="mt-5 mb-5 flex flex-wrap gap-2">

                                    {project?.technologies?.slice(0, 4).map((technologyId) => {
                                        const technology = technologies.find(
                                            technology => technology.id === technologyId);

                                        if (!technology) return null;

                                        return (

                                            <li
                                                key={technology.id}
                                                className="flex items-center justify-center gap-2 p-2  transition hover:scale-115"
                                            >
                                                <img className="w-6 sm:w-8" src={technology.icon} alt={technology.name} />

                                            </li>
                                        );

                                    })}

                                </div>

                                {/* FOOTER */}
                                <div className="flex justify-between items-center mb-4 mt-4 text-xs">

                                    <div
                                        className="flex items-center gap-2 bg-linear-to-r from-blue-400 via-purple-700 bg-clip-text text-transparent">

                                        <span>Ver proyecto</span>

                                        <MoveRight
                                            color="#863c83"
                                            strokeWidth={1}
                                            size={16}
                                        />

                                    </div>
                                    <a href={project.urlGitHub}
                                        onClick={(e) => e.stopPropagation()}>

                                        <img
                                            className="bg-white rounded-full w-5 h-5"
                                            src={github}

                                            alt="GitHub"
                                        />

                                    </a>






                                </div>

                            </div>

                        </div>

                    </Link>

                ))}

            </div>

        </div>
    )
}