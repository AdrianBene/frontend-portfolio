import { Link, useParams } from "react-router-dom";
import { ArrowBigRight, NotebookPen, SquareArrowOutUpRight } from "lucide-react";
import github from "/src/assets/github.png"

import Carousel from "../components/Carrusel.jsx";
import { useEffect, useState } from "react";


export default function DetailProyect() {
    const { id } = useParams();
    const [project, SetProject] = useState(null)
    console.log(id)



    useEffect(() => {
    const getProyectById = async () => {
        try {
           

            const response = await fetch(`http://localhost:8080/api/projects/${id}`)

            if (!response.ok) {
                throw new Error(`No se ha podido encontrar el pryecto co id ${id}`)
            }
            const data = await response.json();
            SetProject(data);


        } catch (error) {
            console.log(error)
        }

    }
    getProyectById();

}, [id])


if (!project) {
        return (
            <div className="text-white">
                Cargando proyecto...
            </div>
        );
    }
console.log(project)




return (
    <div className="text-white bg-linear-to-r from-black/80 to-transparent font-sans px-6 sm:px-10 lg:px-20 py-10">

        {/* BOTÓN VOLVER */}
        <div className="mb-6">
            <Link to="/proyect">
                <p className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition">
                    <ArrowBigRight />
                    Volver a proyectos
                </p>
            </Link>
        </div>

        {/* CONTENEDOR PRINCIPAL */}
        <div className="flex flex-col lg:flex-row gap-6">

            {/* PROYECTO INFO */}
            <div
                className="w-full bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 p-6">

                {/* TÍTULO */}
                <h2 className="flex items-center gap-3 text-3xl sm:text-4xl lg:text-5xl mb-5">
                    <NotebookPen />
                    {project.name}


                </h2>

                {/* DESCRIPCIÓN */}
                <p className="text-gray-400 text-sm sm:text-base mb-6">

                </p>

                {/* BOTONES */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link to={project.urlGitHub}>
                    
                     <button
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 hover:bg-gradient-to-r from-blue-400 via-purple-700 transition w-full sm:w-auto">


                       
                            <img className="bg-white w-5 h-5 rounded-full" src={github} alt="GitHub" />
                            Ver código
                     



                    </button>
                    </Link>

                   

                    <button
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 hover:bg-gradient-to-r from-blue-400 via-purple-700 transition w-full sm:w-auto">

                        <a href="#" className="flex items-center gap-2">
                            <SquareArrowOutUpRight size={15} />
                            Visitar proyecto
                        </a>

                    </button>

                </div>

            </div>

            {/* INFO LATERAL */}
            <div
                className="w-full lg:w-[280px] bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 p-6 flex flex-col sm:flex-row lg:flex-col justify-between gap-6 text-gray-400 text-sm">

                <div className="flex flex-col items-center text-center">
                    <p>Fecha de creación</p>
                    <span className="mt-2 text-white">1/7/2015</span>
                </div>

                <div className="flex flex-col items-center text-center">
                    <p>Estado</p>
                    <span className="mt-2 border font-bold rounded-2xl px-3 py-1 text-green-200 bg-green-900">
                        Completado
                    </span>
                </div>

            </div>

        </div>

        {/* TECNOLOGÍAS */}
        <div
            className="mt-10 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 p-6">

            <h3 className="text-2xl sm:text-3xl mb-6">Tecnologías</h3>

            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                {/*AQUI METERE LAS TECNOLOGIAS AL CONECTARLO AL BACK ESTO ES PARA PODER MOSTRARLO*/}

                {project.technologies.map((technologies) => (
                    <li
                        key={technologies.id}
                        className="flex items-center justify-center gap-2 p-2 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 transition hover:scale-105"
                    >
                        <img className="w-6 sm:w-8" src={technologies.icon} alt="React" />
                        {technologies.name}
                    </li>
                ))}

            </ul>

        </div>

        {/* CARRUSEL */}
        <h3 className="text-2xl sm:text-3xl mt-10 mb-4">
            Capturas del proyecto
        </h3>

        <div
            className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 p-4 sm:p-6">

            <Carousel />

        </div>

    </div>
)
}