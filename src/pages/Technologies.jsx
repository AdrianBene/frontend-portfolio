import { Cloud, CodeXml, Computer, Database, Wallpaper } from "lucide-react";
import atom from "/src/assets/atom.png"
import { useEffect, useState } from "react";

export default function Technologies() {

    const [technologies, SetTechnologies] = useState([])




    useEffect(() => {
        const getTechnologies = async () => {
            const response = await fetch("http://localhost:8080/api/technologies");
            const data = await response.json();
            SetTechnologies(data);

        }
        getTechnologies();
    }, [])
    console.log(technologies);




    //PROBAR UTILIZANDO UN ARRAY CON OBJETO PARA LAS TECNOLOGIAS, PARA ASI UTILIZAR UN MAP Y AHORRAR MUCHISIMO CODIGO.
    //ADEMÁS PODRE FILTRAR Y DIVIDIR LAS TECNOLOGIAS ENTRE BACK Y FRONT


    return (
        <div className="bg-linear-to-r from-black/80 font-mono text-sm text-white px-6 sm:px-10 lg:px-20 py-10">

            {/* TITULO */}
            <div className="flex flex-col items-center text-center pt-5 mb-10">
                <h3 className="uppercase">Mis tecnologías</h3>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl">
                    Tecnologías que uso
                </h1>

                <p className="text-gray-400 mt-2 text-sm sm:text-base max-w-2xl">
                    Estas son las tecnologías que uso para realizar los distintos proyectos que he creado
                </p>
            </div>

            {/* GRID PRINCIPAL */}
            <div className="flex flex-col gap-6">

                {/* FILA 1 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* FRONTEND */}
                    <div
                        className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10">

                        <div className="flex items-start gap-4 p-5">

                            <Wallpaper color="#a710f9" strokeWidth={0.75} />

                            <div>
                                <h3 className="text-lg">Frontend</h3>
                                <p className="text-gray-400 text-sm">
                                    Interfaces modernas, interactivas y responsivas
                                </p>
                            </div>

                        </div>

                        <div className="p-5 flex flex-wrap gap-3">

                            {
                                technologies.filter(tech => tech.typeTechnology === "Frontend").map(tech => {
                                    return (
                                        <div key={tech.id}
                                            className="flex flex-col items-center p-2 transition duration-200 hover:scale-125">
                                            <img className="w-10" src={tech.icon} alt={tech.name} />

                                        </div>

                                    )

                                })
                            }



                        </div>

                    </div>

                    {/* BACKEND */}
                    <div
                        className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10">

                        <div className="flex items-start gap-4 p-5">

                            <Computer color="#a710f9" strokeWidth={0.75} />

                            <div>
                                <h3 className="text-lg">Backend</h3>
                                <p className="text-gray-400 text-sm">
                                    APIs y lógica de servidor escalable y fiable
                                </p>
                            </div>

                        </div>

                        <ul className="p-5 flex flex-wrap gap-3">

                            {
                                technologies.filter(tech => tech.typeTechnology === "Backend").map(tech => (
                                    <li key={tech.id}
                                        className="flex flex-col items-center p-2 transition duration-200 hover:scale-125">
                                        <img className="w-10" src={tech.icon} alt={tech.name} />
                                       
                                    </li>

                                ))
                            }



                        </ul>

                    </div>

                </div>

                {/* FILA 2 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* BASE DE DATOS */}
                    <div
                        className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10">

                        <div className="flex items-start gap-4 p-5">

                            <Database color="#a710f9" strokeWidth={0.75} />

                            <div>
                                <h3 className="text-lg">Base de datos</h3>
                                <p className="text-gray-400 text-sm">
                                    Gestión y almacenamiento de datos
                                </p>
                            </div>

                        </div>

                         <ul className="p-5 flex flex-wrap gap-3">

                            {
                                technologies.filter(tech => tech.typeTechnology === "Database").map(tech => (
                                    <li key={tech.id}
                                        className="flex flex-col items-center p-2 transition duration-200 hover:scale-125">
                                        <img className="w-10" src={tech.icon} alt={tech.name} />
                                       
                                    </li>

                                ))
                            }



                        </ul>

                    </div>

                    {/* HERRAMIENTAS */}
                    <div
                        className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10">

                        <div className="flex items-start gap-4 p-5">

                            <CodeXml color="#a710f9" strokeWidth={0.75} />

                            <div>
                                <h3 className="text-lg">Herramientas</h3>
                                <p className="text-gray-400 text-sm">
                                    Desarrollo y productividad
                                </p>
                            </div>

                        </div>
                        <ul className="p-5 flex flex-wrap gap-3">

                            {
                                technologies.filter(tech => tech.typeTechnology === "Tools").map(tech => (
                                    <li key={tech.id}
                                        className="flex flex-col items-center p-2 transition duration-200 hover:scale-125">
                                        <img className="w-10" src={tech.icon} alt={tech.name} />
                                       
                                    </li>

                                ))
                            }



                        </ul>

                        

                    </div>

                    {/* DESPLIEGUE */}
                    <div
                        className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10">

                        <div className="flex items-start gap-4 p-5">

                            <Cloud color="#a710f9" strokeWidth={0.75} />

                            <div>
                                <h3 className="text-lg">Despliegue</h3>
                                <p className="text-gray-400 text-sm">
                                    Hosting y cloud
                                </p>
                            </div>

                        </div>

                        <ul className="p-5 flex flex-wrap gap-3">

                            {
                                technologies.filter(tech => tech.typeTechnology === "Deployment").map(tech => (
                                    <li key={tech.id}
                                        className="flex flex-col items-center p-2 transition duration-200 hover:scale-125">
                                        <img className="w-10" src={tech.icon} alt={tech.name} />
                                       
                                    </li>

                                ))
                            }



                        </ul>
                    </div>

                </div>

            </div>

        </div>
    )
}