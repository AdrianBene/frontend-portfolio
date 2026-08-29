import { ArrowBigRight, CalendarDays, Code, Download, Goal, Mail, MapPin, TrendingUp, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AboutMe() {


    const [technologies, SetTechnologies] = useState([]);


    useEffect(() => {

        const getTechnologies = async () => {
            const response = await fetch("http://localhost:8080/api/technologies");
            const data = await response.json();
            SetTechnologies(data);
        }



        getTechnologies();

    }, [])








    return (

        <div className="font-mono text-gray-400">

            {/* CONTENEDOR PRINCIPAL */}
            <div className="flex flex-col lg:flex-row justify-center items-center gap-10 px-6 py-10">

                {/* FOTO + ESTADÍSTICAS */}
                <div
                    style={{ backgroundImage: `url(/foto.jpg)` }}
                    className="
                flex items-end justify-center
                bg-cover bg-center
                w-full max-w-105
                h-100 sm:h-125
                text-white
                bg-slate-950/80
                border border-indigo-500/20
                rounded-3xl
                p-4
                shadow-lg shadow-indigo-500/10
            "
                >
                    <div className="flex rounded-lg border border-slate-800 bg-slate-950">

                        <div className="flex-1 p-3 text-center">
                            <h3 className="text-xl sm:text-2xl font-bold text-indigo-500">
                                2+
                            </h3>
                            <p className="text-xs text-gray-400">
                                Años de experiencia
                            </p>
                        </div>

                        <div className="flex-1 p-3 text-center border-l border-slate-800">
                            <h3 className="text-xl sm:text-2xl font-bold text-indigo-500">
                                15+
                            </h3>
                            <p className="text-xs text-gray-400">
                                Proyectos completados
                            </p>
                        </div>

                    </div>
                </div>

                {/* SOBRE MI */}
                <div className="w-full max-w-175 bg-linear-to-r from-black/80 to-transparent p-5 rounded-2xl">

                    <h3 className="uppercase bg-linear-to-r from-blue-400 via-purple-950 bg-clip-text text-transparent mb-5">
                        Sobre mí
                    </h3>

                    <h1 className="uppercase text-3xl sm:text-4xl font-bold bg-linear-to-r from-white via-purple-700 bg-clip-text text-transparent">
                        Desarrollador Full Stack
                    </h1>

                    <hr className="mb-5 mt-5 w-20 h-0.5 bg-linear-to-r from-purple-500 via-pink-500 to-red-500" />

                    <p className="mb-5 text-sm sm:text-base">
                        ¡Hola soy Adrián Beneroso, un desarrollador Full Stack apasionado por crear aplicaciones web
                        modernas, eficientes y escalables.
                    </p>

                    <p className="mb-5 text-sm sm:text-base">
                        Me especializo en JavaScript, TypeScript, React, Spring Boot y tecnologías relacionadas.
                        Disfruto convertir ideas en soluciones reales, siempre buscando aprender y mejorar cada día.
                    </p>

                    {/* INFO */}
                    <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-4 text-xs sm:text-sm">

                        <li className="flex items-center gap-2">
                            <MapPin size={18} strokeWidth={1} />
                            España, Valencia
                        </li>

                        <li className="flex items-center gap-2">
                            <Mail size={16} strokeWidth={1} />
                            adrianbeneroso@hotmail.com
                        </li>

                        <li className="flex items-center gap-2">
                            <CalendarDays size={16} strokeWidth={1} />
                            Disponible para trabajar
                        </li>

                    </ul>

                    {/* BOTÓN CV */}
                    <button
                        className="
                    mt-10
                    flex justify-center items-center gap-2
                    bg-slate-950/80
                    border border-indigo-500/20
                    rounded-3xl
                    shadow-lg shadow-indigo-500/10
                    hover:bg-linear-to-r from-blue-400 via-purple-700
                    text-white
                    w-full sm:w-40
                    h-10
                "
                    >
                        <a
                            className="flex items-center gap-2"
                            download="Adrian-CV.pdf"
                            href="/curriculum-adrianbeneroso.pdf"
                        >
                            Descargar CV
                            <Download size={16} />
                        </a>
                    </button>

                </div>
            </div>

            {/* MI ENFOQUE + TECNOLOGÍAS */}
            <div className="flex flex-col xl:flex-row justify-center gap-6 px-6 pb-10">

                {/* ENFOQUE */}
                <div
                    className="w-full max-w-125 bg-slate-950/80 border border-indigo-500/20 rounded-3xl p-8 shadow-lg shadow-indigo-500/10">

                    <h1 className="flex gap-2 mb-5 font-bold text-xl text-white">
                        <Goal />
                        Mi enfoque
                    </h1>

                    <p className="text-sm sm:text-base">
                        Me enfoco en escribir código limpio, escalable y mantenible, aplicando buenas prácticas y
                        patrones de diseño.
                    </p>

                    <ul className="mt-10 flex justify-around text-sm">

                        <li className="flex flex-col items-center gap-2 hover:scale-110 transition">
                            <Code size={40} />
                            Código limpio
                        </li>

                        <li className="flex flex-col items-center gap-2 hover:scale-110 transition">
                            <Zap size={40} />
                            Rendimiento
                        </li>

                        <li className="flex flex-col items-center gap-2 hover:scale-110 transition">
                            <TrendingUp size={40} />
                            Escalabilidad
                        </li>

                    </ul>

                </div>

                {/* TECNOLOGÍAS */}
                <div
                    className="w-full max-w-175 bg-slate-950/80 border border-indigo-500/20 rounded-3xl p-8 shadow-lg shadow-indigo-500/10 text-white">

                    <h1 className="flex gap-2 mb-8 font-bold text-xl">
                        <Goal />
                        Tecnologías
                    </h1>

                    <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-6">





                        {
                            technologies.length === 0 ? (

                                <li className="col-span-full text-center  sm:text-lg md:text-xl">Cargando tecnologias...</li>

                            ) : (


                                technologies.slice(0,4).map(tech => (




                                    <li key={tech.id} className="hover:scale-125 transition">
                                        <img className="w-10 sm:w-12 md:w-10 lg:w-16" src={tech.icon} alt="Java" />
                                    </li>

                                ))

                            )





                        }



                    </ul>

                    <Link to="/tecnologics">
                        <p className="mt-10 flex items-center gap-2 text-gray-400 hover:text-white text-sm">
                            <ArrowBigRight />
                            Más tecnologías
                        </p>
                    </Link>

                </div>

            </div>

        </div>

    )

}