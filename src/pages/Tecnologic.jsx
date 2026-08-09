import {Cloud, CodeXml, Computer, Database, Wallpaper} from "lucide-react";
import atom from "/src/assets/atom.png"

export default function Tecnologic() {


    const tecnologies = [{
        name: "React",
        photo: atom,
        categorie: "frontend"
    },]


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

                            <Wallpaper color="#a710f9" strokeWidth={0.75}/>

                            <div>
                                <h3 className="text-lg">Frontend</h3>
                                <p className="text-gray-400 text-sm">
                                    Interfaces modernas, interactivas y responsivas
                                </p>
                            </div>

                        </div>

                        <div className="p-5 flex flex-wrap gap-3">

                            <div
                                className="flex flex-col items-center p-2 border bg-slate-950/80 border-indigo-500/20 rounded-2xl shadow-lg shadow-indigo-500/10">
                                <img className="w-10" src={atom} alt="React"/>
                                <p>React</p>
                            </div>

                        </div>

                    </div>

                    {/* BACKEND */}
                    <div
                        className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10">

                        <div className="flex items-start gap-4 p-5">

                            <Computer color="#a710f9" strokeWidth={0.75}/>

                            <div>
                                <h3 className="text-lg">Backend</h3>
                                <p className="text-gray-400 text-sm">
                                    APIs y lógica de servidor escalable
                                </p>
                            </div>

                        </div>

                        <div className="p-5 flex flex-wrap gap-3">

                            <div
                                className="flex flex-col items-center p-2 border bg-slate-950/80 border-indigo-500/20 rounded-2xl shadow-lg shadow-indigo-500/10">
                                <img className="w-10" src={atom} alt="Python"/>
                                <p>Python</p>
                            </div>

                        </div>

                    </div>

                </div>

                {/* FILA 2 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* BASE DE DATOS */}
                    <div
                        className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10">

                        <div className="flex items-start gap-4 p-5">

                            <Database color="#a710f9" strokeWidth={0.75}/>

                            <div>
                                <h3 className="text-lg">Base de datos</h3>
                                <p className="text-gray-400 text-sm">
                                    Gestión y almacenamiento de datos
                                </p>
                            </div>

                        </div>

                        <div className="p-5 flex flex-wrap gap-3">

                            <div
                                className="flex flex-col items-center p-2 border bg-slate-950/80 border-indigo-500/20 rounded-2xl shadow-lg shadow-indigo-500/10">
                                <img className="w-10" src={atom} alt="MySQL"/>
                                <p>MySQL</p>
                            </div>

                        </div>

                    </div>

                    {/* HERRAMIENTAS */}
                    <div
                        className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10">

                        <div className="flex items-start gap-4 p-5">

                            <CodeXml color="#a710f9" strokeWidth={0.75}/>

                            <div>
                                <h3 className="text-lg">Herramientas</h3>
                                <p className="text-gray-400 text-sm">
                                    Desarrollo y productividad
                                </p>
                            </div>

                        </div>

                        <div className="p-5 flex flex-wrap gap-3">

                            <div
                                className="flex flex-col items-center p-2 border bg-slate-950/80 border-indigo-500/20 rounded-2xl shadow-lg shadow-indigo-500/10">
                                <img className="w-10" src={atom} alt="Git"/>
                                <p>Git</p>
                            </div>

                        </div>

                    </div>

                    {/* DESPLIEGUE */}
                    <div
                        className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10">

                        <div className="flex items-start gap-4 p-5">

                            <Cloud color="#a710f9" strokeWidth={0.75}/>

                            <div>
                                <h3 className="text-lg">Despliegue</h3>
                                <p className="text-gray-400 text-sm">
                                    Hosting y cloud
                                </p>
                            </div>

                        </div>

                        <div className="p-5 flex flex-wrap gap-3">

                            <div
                                className="flex flex-col items-center p-2 border bg-slate-950/80 border-indigo-500/20 rounded-2xl shadow-lg shadow-indigo-500/10">
                                <img className="w-10" src={atom} alt="Vercel"/>
                                <p>Vercel</p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}