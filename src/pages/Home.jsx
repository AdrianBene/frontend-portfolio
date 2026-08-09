import {Download} from "lucide-react";
import {Prism as SyntaxHighlighter} from "react-syntax-highlighter";
import {oneDark} from "react-syntax-highlighter/src/styles/prism/index.js";
import {useEffect, useState} from "react";
import {Link} from "react-router-dom";

export default function Home() {


    const textoCompleto = "Full Stack Developer";
    const [textoMostrado, setTextoMostrado] = useState("");
    const [indice, setIndice] = useState(0);


    useEffect(() => {
        if (indice < textoCompleto.length) {
            const timeout = setTimeout(() => {
                setTextoMostrado((prevState) => prevState + textoCompleto[indice]);
                setIndice(indice + 1);


            }, 100)
            return () => clearTimeout(timeout);

        }

    }, [indice, textoCompleto]);

    const code = `
    const developer = () => {
    
    name:"Adrian,
 
    role:"Full Stack Developer",
    
    email:adrianbeneroso@hotmail.com,
    
    skills:["JavaScript","React","Java",
    "TailwindCSS","Next","Vite"]
    }`

    return (


        <div
            className="grid grid-cols-1 lg:grid-cols-2 font-mono bg-linear-to-r from-black/80 to-transparent min-h-screen">

            {/* Texto */}
            <div className="text-white px-6 sm:px-10 lg:pl-20 pt-16 sm:pt-20 lg:pt-25">

                <h3 className="text-gray-400 text-lg">
                    ¡Hola soy!
                </h3>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl mt-4 mb-5 font-bold">
                    Adrián Beneroso
                </h1>

                <h6 className="text-3xl sm:text-4xl lg:text-6xl font-bold bg-linear-to-r from-blue-400 via-purple-700 bg-clip-text text-transparent">
                    {textoMostrado}
                </h6>

                <div className="mt-8 lg:mt-10">
                    <p className="text-sm sm:text-base lg:text-lg leading-relaxed">
                        Desarrollo aplicaciones web modernas y escalables utilizando
                        tecnologías de frontend y backend.
                        Apasionado por el código limpio y las buenas experiencias de usuario.
                    </p>
                </div>

                <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6">

                    <Link to="/proyect">
                        <button
                            className="bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 w-full sm:w-40 py-2 hover:bg-gradient-to-r from-blue-400 via-purple-700 transition">
                            Ver proyectos
                        </button>
                    </Link>

                    <button
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 w-full sm:w-45 hover:bg-gradient-to-r from-blue-400 via-purple-700 transition">

                        <a
                            className="flex items-center gap-2"
                            download="Adrian-CV.pdf"
                            href="/curriculum-adrianbeneroso.pdf">

                            Descargar CV
                            <Download size={16}/>
                        </a>

                    </button>

                </div>

            </div>

            {/* Ventana Mac */}
            <div className="flex justify-center items-center px-4 py-10 lg:py-0">

                <div
                    className="w-full max-w-[500px] lg:w-[500px] lg:h-[500px] rounded-xl overflow-hidden shadow-2xl bg-gray-800 font-mono">

                    {/* Barra superior */}
                    <div
                        className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-blue-400 via-purple-700 border-b">

                <span className="text-sm font-medium">
                    Mi perfil
                </span>

                        <div className="flex gap-2">
                            <button className="w-3 h-3 rounded-full bg-yellow-400"/>
                            <button className="w-3 h-3 rounded-full bg-green-400"/>
                            <button className="w-3 h-3 rounded-full bg-red-500"/>
                        </div>

                    </div>

                    {/* Contenido */}
                    <div className="p-2 sm:p-4 lg:p-6 overflow-auto">

                        <SyntaxHighlighter
                            language="javascript"
                            style={oneDark}
                            customStyle={{
                                fontSize: "0.8rem",
                                background: "transparent",
                            }}
                        >
                            {code}
                        </SyntaxHighlighter>

                    </div>

                </div>

            </div>

        </div>

    )
}