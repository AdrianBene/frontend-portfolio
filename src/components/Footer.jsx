export default function Footer() {
    return (
        <footer className="w-full pt-20 text-white font-mono bg-linear-to-r from-black/80 to-transparent ">

            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-start px-6 lg:px-0 pb-10">

                {/* BLOQUE IZQUIERDO (como el original en desktop) */}
                <div className="lg:ml-15 text-center lg:text-left">

                    <h1 className="text-gray-400 lg:ml-5">
                        Conectemos
                    </h1>

                    {/* ICONOS */}
                    <div className="mt-5">

                        <ul className="flex justify-center lg:justify-start gap-6 lg:ml-5">

                            <li>
                                <a href="#">
                                    <img
                                        className="h-7 hover:scale-110 transition"
                                        src="/src/assets/linkedin.png"
                                        alt="LinkedIn"
                                    />
                                </a>
                            </li>

                            <li>
                                <a href="https://github.com/AdrianBene" target="_blank">
                                    <img
                                        className="h-7 bg-white rounded-full hover:scale-110 transition"
                                        src="/src/assets/github.png"
                                        alt="GitHub"
                                    />
                                </a>
                            </li>

                            <li>
                                <a href="mailto:adrianbeneroso@hotmail.com">
                                    <img
                                        className="h-7 hover:scale-110 transition"
                                        src="/src/assets/gmail.png"
                                        alt="Email"
                                    />
                                </a>
                            </li>

                        </ul>

                    </div>

                </div>

            </div>

        </footer>
    )
}