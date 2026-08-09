import {Clock4, Mail, MapPin, Rocket, Send} from "lucide-react";
import * as emailjs from "@emailjs/browser";
import {useState} from "react";


export default function Conatct() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [title, setTitle] = useState("");


    const sendEmail = async (e) => {

        e.preventDefault();
        console.log(import.meta.env.VITE_EMAILJS_SERVICE_ID);
        console.log(import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
        console.log(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
        await emailjs.send(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,

            {
                name: name,
                email: email,
                message: message,
                title: title
            },
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        )
            .then(() => {
                alert("Email enviado correctamente");
            })
            .catch((error) => {
                console.error("Error:", error);
                alert("Error al enviar el email");
            });
        setName("");
        setEmail("");
        setMessage("");
        setTitle("");


    };


    return (
        <div className="bg-linear-to-r from-black/80 font-mono text-sm text-white px-6 sm:px-10 lg:px-20 py-10">

            {/* TITULO */}
            <div className="text-center pb-10">
                <h3 className="text-lg uppercase bg-linear-to-r from-white via-purple-700 bg-clip-text text-transparent">
                    Hablemos
                </h3>

                <h1 className="text-3xl sm:text-4xl mt-5">
                    ¿Tienes un proyecto en s?
                </h1>

                <p className="mt-5 text-gray-400 text-sm sm:text-base">
                    Estoy siempre abierto a nuevas oportunidades y colaboraciones.
                    <br/>
                    Si tienes alguna idea o proyecto, no dudes en contactarme.
                </p>
            </div>

            {/* CONTENIDO */}
            <div className="flex flex-col lg:flex-row gap-10 justify-center">

                {/* INFO CONTACTO */}
                <div className="w-full lg:w-[320px] text-sm">

                    <h3 className="text-white mb-2">Información de contacto</h3>

                    <p className="text-gray-400 mb-6">
                        Puedes escribirme directamente por email o a través de mis redes sociales.
                    </p>

                    {/* CARD */}
                    <div
                        className="flex items-center gap-4 mt-4 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 p-4 hover:scale-105 transition">

                        <Mail color="#a710f9" strokeWidth={0.75}/>

                        <div>
                            <p>Email</p>
                            <p className="text-gray-400 text-xs sm:text-sm">
                                adrianbeneroso@gmail.com
                            </p>
                        </div>

                    </div>

                    <div
                        className="flex items-center gap-4 mt-4 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 p-4 hover:scale-105 transition">

                        <MapPin color="#a710f9" strokeWidth={0.75}/>

                        <div>
                            <p>Ubicación</p>
                            <p className="text-gray-400 text-xs sm:text-sm">
                                Valencia, España
                            </p>
                        </div>

                    </div>

                    <div
                        className="flex items-center gap-4 mt-4 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 p-4 hover:scale-105 transition">

                        <Clock4 color="#a710f9" strokeWidth={0.75}/>

                        <div>
                            <p>Disponibilidad</p>
                            <p className="text-gray-400 text-xs sm:text-sm">
                                Tiempo completo
                            </p>
                        </div>

                    </div>

                    <div
                        className="flex items-center gap-4 mt-4 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 p-4 hover:scale-105 transition">

                        <Rocket color="#a710f9" strokeWidth={0.75}/>

                        <div>
                            <p>Respuesta promedio</p>
                            <p className="text-gray-400 text-xs sm:text-sm">
                                Menos de 24 horas
                            </p>
                        </div>

                    </div>

                </div>

                {/* FORMULARIO */}
                <div
                    className="w-full lg:w-[600px] bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 p-6">

                    <h3 className="text-lg mb-2">Envíame un mensaje</h3>

                    <p className="text-sm text-gray-400 mb-6">
                        Completa el formulario y me pondré en contacto lo antes posible.
                    </p>

                    <form onSubmit={sendEmail} className="space-y-4">

                        {/* FILA NOMBRE + EMAIL */}
                        <div className="flex flex-col sm:flex-row gap-4">

                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Tu nombre"
                                type="text"
                                className="w-full h-10 px-3 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10"
                            />

                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                name="email"
                                placeholder="Tu email"
                                type="email"
                                className="w-full h-10 px-3 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10"
                            />

                        </div>

                        {/* ASUNTO */}
                        <input
                            name="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Asunto"
                            type="text"
                            className="w-full h-10 px-3 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10"
                        />

                        {/* MENSAJE */}
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            name="message"
                            placeholder="Cuéntame más sobre tu idea..."
                            rows="6"
                            className="w-full p-4 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10"
                        />

                        {/* BOTÓN */}
                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 bg-slate-950/80 border border-indigo-500/20 rounded-3xl shadow-lg shadow-indigo-500/10 w-full sm:w-45 p-2 hover:bg-gradient-to-r from-blue-400 via-purple-700 transition"
                        >
                            <Send strokeWidth={0.75}/>
                            Enviar mensaje
                        </button>

                    </form>

                </div>

            </div>

        </div>
    )
}