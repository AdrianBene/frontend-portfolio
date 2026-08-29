
import { CircleX, Eye } from "lucide-react";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

export default function Dashboard() {


    const [project, SetProject] = useState([]);
    const [technologies, setTechnologies] = useState([]);
    const [images, setImages] = useState([]);
    const [newImages, setNewImages] = useState([]);
    const [deletedImages, setDeletedImages] = useState([]);
    const [icon, setIcon] = useState();
    const [showModalCreate, setShowModal] = useState(false);
    const [showModalUpdate, setShowModalUpdate] = useState(false);
    const [showModalTechnologies, setShowModalTechnologies] = useState(false)
    const [showModalUpdateTechnologies, setShowModalUpdateTechnologies] = useState(false)
    const navigate = useNavigate();

      const [formData, setFormData] = useState({
        name: "",
        description: "",
        technologies: [],
        state: "",
        urlGitHub: "",
        urlWebsite: ""
    });
    const [projectDataUpdate, setProjectDataUpdate] = useState({

        name: "",
        description: "",
        state: "",
        urlGitHub: "",
        urlWebsite: "",
        technologies: [],
        images: []
    })

     const updateProject =  (project) => {


        setProjectDataUpdate(
            {
                id: project.id,
                name: project.name,
                description: project.description,
                state: project.state,
                urlGitHub: project.urlGitHub,
                urlWebsite: project.urlWebsite,
                technologies: project.technologies?.map(
                    (technology) => technology.id
                ) || [],
                images: project.images || []
            }
        )

        setNewImages([]);
        setDeletedImages([]);

        setShowModalUpdate(true);



    }

  const [technologyData, setTechnologyData] = useState({

        id: null,
        name: "",
        typeTechnology: ""
    })

    const editTechnology = (technology) => {
        setTechnologyData({
            id: technology.id,
            name: technology.name,
            typeTechnology: technology.typeTechnology,
            icon: technology.icon
        });

        setShowModalUpdateTechnologies(true)

    }

     const handlerUpdateProject = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();

            const project = {
                name: projectDataUpdate.name,
                description: projectDataUpdate.description,
                state: projectDataUpdate.state,
                urlGitHub: projectDataUpdate.urlGitHub,
                urlWebsite: projectDataUpdate.urlWebsite,
                technologies: projectDataUpdate.technologies
            };

            formData.append(
                "project",
                new Blob(
                    [JSON.stringify(project)],
                    { type: "application/json" }
                )
            );

            newImages.forEach((image) => {
                formData.append("images", image);
            });

            if (deletedImages.length > 0) {
                deletedImages.forEach((imageId) => {
                    formData.append("deletedImages", String(imageId));
                });
            }

            const response = await fetch(
                `http://localhost:8080/api/projects/${projectDataUpdate.id}`,
                {
                    method: "PUT",
                    body: formData
                }
            );

            if (!response.ok) {
                throw new Error("Error al actualizar el proyecto");
            }

            const updatedProject = await response.json();

            SetProject((prevProjects) =>
                prevProjects.map((project) =>
                    project.id === updatedProject.id
                        ? updatedProject
                        : project
                )
            );

            alert("Proyecto modificado correctamente");

            setShowModalUpdate(false);
            setNewImages([]);
            setDeletedImages([]);

        } catch (e) {
            console.log("Error al actualizar", e);
        }
    };

    const createTechnology = async (e) => {
        e.preventDefault();

        const data = new FormData();



        data.append("technology",
            new Blob([JSON.stringify(technologyData)],
                { type: "application/json" })
        );


        data.append("icon", icon);


        try {
            const response = await fetch("http://localhost:8080/api/technologies", {
                method: "POST",
                body: data
            });
            if (!response.ok) {
                throw new Error("Error al crear la tecnología")
            }
            const newTechnology = await response.json();

            setTechnologies((prev) => [...prev, newTechnology]);
            alert("Tecnología creada correctamente");
            setTechnologyData({
                name: "",
                typeTechnology: ""

            })
            setIcon(null)



        } catch (e) {
            console.log(e)
        }

    }

    const deleteProject = async (id) => {


        try {
            const response = await fetch(`http://localhost:8080/api/projects/${id}`, {
                method: "DELETE"
            })
            if (!response.ok) {
                throw new Error("Error al eliminar el proyecto")
            }

            SetProject(prev => prev.filter(project => project.id !== id))
        } catch (e) {
            console.log(e)
        }
    }

    const deleteTechnology = async (id) => {
        try {
            const response = await fetch(`http://localhost:8080/api/technologies/${id}`,
                {
                    method: "DELETE"
                })
            if (!response.ok) {
                throw new Error("Error al eliminar la tecnología");
            }
            setTechnologies((prev) => prev.filter(technology => technology.id !== id));

        } catch (e) {
            console.log(e)
        }



    }

    const updateTechnology = async (e) => {

        e.preventDefault();



        try {
            const formData = new FormData();

            const technology = {
                name: technologyData.name,
                typeTechnology: technologyData.typeTechnology
            }

            formData.append("technology", new Blob([JSON.stringify(technology)], {
                type: "application/json"
            }));

            if (technologyData.icon) {
                formData.append("icon", technologyData.icon)
            }

            const response = await fetch(`http://localhost:8080/api/technologies/${technologyData.id}`, {
                method: "PUT",
                body: formData
            })
            if (!response.ok) {
                throw new Error("Error al modificar la tecnologia")
            }
            const updatedTechnology = await response.json();

            setTechnologies((prev) =>
                prev.map((technology) =>
                    technology.id === updatedTechnology.id
                        ? updatedTechnology
                        : technology
                )
            );


            setTechnologyData({
                id: null,
                name: "",
                typeTechnology: "",
                icon: null
            });

            setIcon(null);
            alert("Tecnologia modificada correctamente")
            setShowModalUpdateTechnologies(false)


        } catch (e) {
            console.log(e);
        }
    }


    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();

        const project = {
            name: formData.name,
            description: formData.description,
            technologies: formData.technologies,
            state: formData.state,
            urlGitHub: formData.urlGitHub,
            urlWebsite: formData.urlWebsite
        };

        data.append(
            "project",
            new Blob(
                [JSON.stringify(project)],
                { type: "application/json" }
            )
        );

        images.forEach((image) => {
            data.append("images", image);
        });

        try {
            // 1. Crear proyecto
            const response = await fetch(
                "http://localhost:8080/api/projects",
                {
                    method: "POST",
                    body: data
                }
            );

            if (!response.ok) {
                throw new Error(`Error: ${response.status}`);
            }

            const result = await response.json();

            // 2. Añadir el proyecto a la tabla
            SetProject((prev) => [...prev, result]);

            // 3. Volver a obtener las tecnologías
            const technologyResponse = await fetch(
                "http://localhost:8080/api/technologies"
            );

            if (!technologyResponse.ok) {
                throw new Error("Error al actualizar las tecnologías");
            }

            const technologyData = await technologyResponse.json();

            // 4. Actualizar las tecnologías
            setTechnologies(technologyData);

            // 5. Limpiar formulario
            setFormData({
                name: "",
                description: "",
                technologies: [],
                state: "",
                urlGitHub: "",
                urlWebsite: ""
            });

            setImages([]);

            setShowModal(false);

            alert("Proyecto creado correctamente");

        } catch (error) {
            console.error("Error al crear proyecto:", error);
        }
    };




    useEffect(() => {
        const getProyect = async () => {
            try {
                const response = await fetch("http://localhost:8080/api/projects");

                if (!response.ok) {
                    throw new Error("Error al obtener los projectos")
                }
                const data = await response.json();
                SetProject(data)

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


    return (
        <div className=" bg-linear-to-r from-black/80 to-transparent font-mono">
            <div className="text-center text-white pb-10 ">
                <h1 className="text-4xl">Dashboard</h1>
                <p className="text-gray-400">Gestiona tus proyectos y tecnologias de tu portfolio</p>
            </div>

            <div className=" bg-[#0d1525] border border-[#1d2a40] rounded-xl overflow-hidden  ">



                <div className="flex justify-between items-center px-6 py-4">
                    <h2 className="text-white text-lg font-semibold">
                        Proyectos
                    </h2>

                    <button onClick={() => setShowModal(true)}
                        className="bg-[#4f35d4] hover:bg-[#6045e8] text-white 
                           px-4 py-2 rounded-lg text-sm">
                        + Añadir proyecto
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">

                        <thead className="bg-[#111c30] text-gray-400 uppercase text-xs tracking-wider">
                            <tr className="text-center">
                                <th className="px-5 py-4">ID</th>
                                <th className="px-5 py-4 text-left">Título</th>
                                <th className="px-5 py-4 text-left">Descripción</th>
                                <th className="px-5 py-4">Tecnologías</th>
                                <th className="px-5 py-4">GitHub</th>
                                <th className="px-5 py-4">Web</th>
                                <th className="px-5 py-4">Estado</th>
                                <th className="px-5 py-4">Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {project.map((project) => (

                                <tr
                                    key={project.id}
                                    className="border-t border-[#1d2a40] hover:bg-[#111c30] transition"
                                >

                                    {/* ID */}
                                    <td className="px-5 py-5 text-center text-gray-500 font-medium">
                                        #{project.id}
                                    </td>

                                    {/* Título */}
                                    <td className="px-5 py-5 text-white font-semibold whitespace-nowrap">


                                        {project.name}


                                    </td>

                                    {/* Descripción */}
                                    <td className="px-5 py-5 text-gray-400 max-w-xs">
                                        <p className="line-clamp-2">
                                            {project.description}
                                        </p>
                                    </td>

                                    {/* Tecnologías */}
                                    <td className="px-5 py-5">
                                        <div className="flex flex-wrap justify-center gap-2">
                                            {project.technologies?.map((technology) => (
                                                <span
                                                    key={technology.id}
                                                    className="px-2.5 py-1 rounded-md
                                    bg-[#14294b]
                                    border border-[#243e66]
                                    text-blue-400
                                    text-xs font-medium"
                                                >
                                                    {technology}
                                                </span>
                                            ))}
                                        </div>
                                    </td>

                                    {/* GitHub */}
                                    <td className="px-5 py-5 text-center">
                                        <a
                                            href={project.urlGitHub}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center px-3 py-1.5
                            rounded-md bg-[#14294b]
                            text-blue-400
                            hover:bg-[#1b3a68]
                            transition text-xs font-medium"
                                        >
                                            GitHub
                                        </a>
                                    </td>

                                    {/* Web */}
                                    <td className="px-5 py-5 text-center">
                                        <a
                                            href={project.urlWebsite}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center px-3 py-1.5
                            rounded-md bg-[#172c27]
                            text-green-400
                            hover:bg-[#1d4035]
                            transition text-xs font-medium"
                                        >
                                            Visitar
                                        </a>
                                    </td>

                                    {/* Estado */}
                                    <td className="px-5 py-5 text-center">
                                        <span className="px-3 py-1 rounded-full
                            bg-green-500/10
                            border border-green-500/20
                            text-green-400
                            text-xs font-medium">
                                            {project.state}
                                        </span>
                                    </td>

                                    {/* Acciones */}
                                    <td className="px-5 py-5">
                                        <div className="flex justify-center gap-2">

                                            <button
                                                onClick={() => updateProject(project)}
                                                className="p-2 rounded-md
                                bg-[#14294b]
                                text-blue-400
                                hover:bg-[#1b3a68]
                                transition"
                                            >
                                                ✏️
                                            </button>

                                            <button
                                                onClick={() => deleteProject(project.id)}
                                                className="p-2 rounded-md
                                bg-[#3a1820]
                                text-red-400
                                hover:bg-[#501d29]
                                transition"
                                            >
                                                🗑️
                                            </button>


                                            <button
                                                onClick={() => navigate(`/projects/${project.id}`)}
                                                className="p-2 rounded-md
                               bg-green-950
                                text-red-400
                                hover:bg-green-900
                                transition hover:border text-white"

                                            >

                                                <Eye color="#f1f1f1" />
                                            </button>



                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>
                    {showModalUpdate && (

                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

                            <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#111c30] p-6 shadow-xl">

                                {/* HEADER */}

                                <div className="flex items-center justify-between mb-6">

                                    <h2 className="text-xl font-semibold text-white">
                                        Modificar proyecto
                                    </h2>

                                    <button
                                        type="button"
                                        onClick={() => setShowModalUpdate(false)}
                                        className="text-gray-400 hover:text-white text-xl"
                                    >
                                        ✕
                                    </button>

                                </div>


                                <form
                                    onSubmit={handlerUpdateProject}
                                    className="space-y-4"
                                >

                                    {/* NOMBRE */}

                                    <div>

                                        <label className="block mb-2 text-sm text-gray-400">
                                            Nombre
                                        </label>

                                        <input
                                            type="text"
                                            value={projectDataUpdate.name}
                                            onChange={(e) =>
                                                setProjectDataUpdate({
                                                    ...projectDataUpdate,
                                                    name: e.target.value
                                                })
                                            }
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        />

                                    </div>


                                    {/* DESCRIPCIÓN */}

                                    <div>

                                        <label className="block mb-2 text-sm text-gray-400">
                                            Descripción
                                        </label>

                                        <textarea
                                            rows="4"
                                            value={projectDataUpdate.description}
                                            onChange={(e) =>
                                                setProjectDataUpdate({
                                                    ...projectDataUpdate,
                                                    description: e.target.value
                                                })
                                            }
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        />

                                    </div>


                                    {/* TECNOLOGÍAS */}

                                    <div className="flex flex-col gap-2">

                                        <label className="text-sm font-medium text-gray-400">
                                            Tecnologías
                                        </label>

                                        <select
                                            defaultValue=""
                                            onChange={(e) => {

                                                const technologyId = Number(e.target.value);

                                                if (
                                                    !projectDataUpdate.technologies.includes(
                                                        technologyId
                                                    )
                                                ) {

                                                    setProjectDataUpdate({
                                                        ...projectDataUpdate,
                                                        technologies: [
                                                            ...projectDataUpdate.technologies,
                                                            technologyId
                                                        ]
                                                    });

                                                }

                                                e.target.value = "";

                                            }}
                                            className="w-full rounded-lg border border-gray-700 bg-[#111c30] px-4 py-3 text-gray-400 outline-none transition focus:border-blue-500"
                                        >

                                            <option value="" disabled>
                                                Selecciona una tecnología
                                            </option>

                                            {technologies.map((technology) => (

                                                <option
                                                    key={technology.id}
                                                    value={technology.id}
                                                >
                                                    {technology.name}
                                                </option>

                                            ))}

                                        </select>


                                        {/* TECNOLOGÍAS SELECCIONADAS */}

                                        <div className="flex flex-wrap gap-2 mt-2">

                                            {projectDataUpdate.technologies.map((id) => {

                                                const technology = technologies.find(
                                                    (technology) =>
                                                        technology.id === id
                                                );

                                                if (!technology) return null;

                                                return (

                                                    <div
                                                        key={id}
                                                        className="flex items-center gap-2 rounded-md bg-blue-600/20 border border-blue-500/30 px-3 py-1.5 text-blue-300"
                                                    >

                                                        <img
                                                            className="w-6 h-6 object-contain"
                                                            src={technology.icon}
                                                            alt={technology.name}
                                                        />

                                                        <span>
                                                            {technology.name}
                                                        </span>

                                                        <button
                                                            type="button"
                                                            onClick={() => {

                                                                setProjectDataUpdate({
                                                                    ...projectDataUpdate,
                                                                    technologies:
                                                                        projectDataUpdate.technologies.filter(
                                                                            (technologyId) =>
                                                                                technologyId !== id
                                                                        )
                                                                });

                                                            }}
                                                            className="hover:text-red-500"
                                                        >
                                                            <CircleX size={18} />
                                                        </button>

                                                    </div>

                                                );

                                            })}

                                        </div>

                                    </div>


                                    {/* ESTADO */}

                                    <select
                                        value={projectDataUpdate.state}
                                        onChange={(e) =>
                                            setProjectDataUpdate({
                                                ...projectDataUpdate,
                                                state: e.target.value
                                            })
                                        }
                                        className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white"
                                    >
                                        <option value="">Selecciona un estado</option>
                                        <option value="COMPLETED">Completado</option>
                                        <option value="IN_PROGRESS">En progreso</option>
                                        <option value="PENDING">Pausado</option>
                                    </select>


                                    {/* GITHUB */}

                                    <div>

                                        <label className="block mb-2 text-sm text-gray-400">
                                            GitHub
                                        </label>

                                        <input
                                            type="url"
                                            value={projectDataUpdate.urlGitHub}
                                            onChange={(e) =>
                                                setProjectDataUpdate({
                                                    ...projectDataUpdate,
                                                    urlGitHub: e.target.value
                                                })
                                            }
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        />

                                    </div>


                                    {/* WEB */}

                                    <div>

                                        <label className="block mb-2 text-sm text-gray-400">
                                            Web
                                        </label>

                                        <input
                                            type="url"
                                            value={projectDataUpdate.urlWebsite}
                                            onChange={(e) =>
                                                setProjectDataUpdate({
                                                    ...projectDataUpdate,
                                                    urlWebsite: e.target.value
                                                })
                                            }
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        />

                                    </div>


                                    {/* IMÁGENES ACTUALES */}

                                    <div>

                                        <label className="block mb-2 text-sm text-gray-400">
                                            Imágenes actuales
                                        </label>

                                        <div className="grid grid-cols-2 gap-3">

                                            {projectDataUpdate.images.map((image) => (

                                                <div
                                                    key={image.id}
                                                    className="relative rounded-md border border-gray-700 bg-[#0b1424] p-2"
                                                >

                                                    <img
                                                        src={image.image}
                                                        alt=""
                                                        className="w-full h-32 object-cover rounded-md"
                                                    />

                                                    <button
                                                        type="button"

                                                        onClick={() => {
                                                            console.log("Eliminando imagen:", image);

                                                            if (image.id == null) {
                                                                console.error("La imagen no tiene ID:", image);
                                                                return;
                                                            }

                                                            setDeletedImages((prev) => [
                                                                ...prev,
                                                                image.id
                                                            ]);

                                                            setProjectDataUpdate((prev) => ({
                                                                ...prev,
                                                                images: prev.images.filter(
                                                                    (img) => img.id !== image.id
                                                                )
                                                            }));
                                                        }}
                                                        className="absolute top-2 right-2 flex items-center justify-center rounded-full bg-red-600 p-1 text-white hover:bg-red-700"
                                                    >
                                                        <CircleX size={18} />
                                                    </button>

                                                </div>

                                            ))}

                                        </div>

                                    </div>


                                    {/* AÑADIR NUEVAS IMÁGENES */}

                                    <div>

                                        <label
                                            htmlFor="imagesUpdate"
                                            className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                                        >
                                            <span>+</span>
                                            Añadir imagen
                                        </label>

                                        <input
                                            id="imagesUpdate"
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {

                                                setNewImages((prev) => [
                                                    ...prev,
                                                    ...Array.from(e.target.files)
                                                ]);

                                            }}
                                        />


                                        {/* PREVISUALIZACIÓN DE NUEVAS IMÁGENES */}

                                        <div className="mt-4 grid grid-cols-2 gap-3">

                                            {newImages.map((image, index) => (

                                                <div
                                                    key={`${image.name}-${index}`}
                                                    className="flex items-center gap-3 rounded-md border border-gray-700 bg-[#0b1424] p-3"
                                                >

                                                    <div className="h-10 w-10 flex-shrink-0 rounded-md bg-gray-700 overflow-hidden">

                                                        <img
                                                            src={URL.createObjectURL(image)}
                                                            alt=""
                                                            className="w-full h-full object-cover"
                                                        />

                                                    </div>

                                                    <div className="flex-1 min-w-0">

                                                        <p className="text-sm text-white truncate">
                                                            {image.name}
                                                        </p>

                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => {

                                                            setNewImages((prev) =>
                                                                prev.filter(
                                                                    (_, i) => i !== index
                                                                )
                                                            );

                                                        }}
                                                        className="flex text-gray-400 hover:text-red-500"
                                                    >
                                                        ✕
                                                    </button>

                                                </div>

                                            ))}

                                        </div>

                                    </div>


                                    {/* BOTONES */}

                                    <div className="flex justify-end gap-3 pt-4">

                                        <button
                                            onClick={() => setShowModalUpdate(false)}
                                            type="button"
                                            className="px-4 py-2 rounded-md bg-gray-700 text-white hover:bg-gray-600"
                                        >
                                            Cancelar
                                        </button>

                                        <button
                                            type="submit"
                                            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                                        >
                                            Modificar proyecto
                                        </button>

                                    </div>

                                </form>

                            </div>

                        </div>

                    )}

                    {showModalCreate && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

                            <div className="w-full max-w-2xl rounded-xl bg-[#111c30] p-6 shadow-xl">

                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold text-white">
                                        Añadir proyecto
                                    </h2>

                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="text-gray-400 hover:text-white text-xl"
                                    >
                                        ✕
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">

                                    <div>
                                        <label className="block mb-2 text-sm text-gray-400">
                                            Nombre
                                        </label>

                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block mb-2 text-sm text-gray-400">
                                            Descripción
                                        </label>

                                        <textarea
                                            rows="4"
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-gray-400">Tecnologías</label>
                                        <select defaultValue=""
                                            onChange={(e) => {
                                                const technologyId = Number(e.target.value);

                                                if (!formData.technologies.includes(technologyId)) {
                                                    setFormData({ ...formData, technologies: [...formData.technologies, technologyId] })
                                                }

                                                e.target.value = "";
                                            }}
                                            className="w-full rounded-lg border border-gray-700 bg-[#111c30] px-4 py-3 text-gray-400 outline-none transition focus:border-blue-500">

                                            <option value="" disabled>

                                                Selecciona una tecnologia
                                            </option>
                                            {
                                                technologies.map((technology) => (
                                                    <option key={technology.id} value={technology.id}>
                                                        {technology.name}
                                                    </option>

                                                ))

                                            }





                                        </select>
                                        <div className="flex flex-wrap gap-2 mt-2">

                                            {
                                                formData.technologies.map((id) => {
                                                    const technology = technologies.find((technology) => technology.id === id);
                                                    return (
                                                        <div key={id} className="flex items-center gap-2 rounded-md bg-blue-600/20 border border-blue-500/300 px-3 py-1.5 text-blue-300">
                                                            <img className="w-6 h-6" src={technology.icon} alt="" />
                                                            <span>{technology.name}</span>
                                                            <button type="button"
                                                                onClick={() => {
                                                                    setFormData({ ...formData, technologies: formData.technologies.filter((technologyId) => technologyId != id) })
                                                                }}
                                                                className="hover:text-red-500"><CircleX /></button>
                                                        </div>

                                                    )
                                                })
                                            }




                                        </div>



                                    </div>
                                    <div>
                                        {/* ESTADO */}

                                        <select
                                            value={formData.state}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    state: e.target.value
                                                })
                                            }
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white"
                                        >
                                            <option value="">Selecciona un estado</option>
                                            <option value="COMPLETED">Completado</option>
                                            <option value="IN_PROGRESS">En progreso</option>
                                            <option value="PENDING">Pausado</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block mb-2 text-sm text-gray-400">
                                            GitHub
                                        </label>

                                        <input
                                            type="url"
                                            value={formData.urlGitHub}
                                            onChange={(e) => setFormData({ ...formData, urlGitHub: e.target.value })}
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block mb-2 text-sm text-gray-400">
                                            Web
                                        </label>

                                        <input
                                            type="url"
                                            value={formData.urlWebsite}
                                            onChange={(e) => setFormData({ ...formData, urlWebsite: e.target.value })}
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="images"
                                            className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                                        >
                                            <span>+</span>
                                            Añadir imagen
                                        </label>

                                        <input
                                            id="images"
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            className="w-full text-gray-400 hidden"
                                            onChange={(e) => {
                                                setImages([...images, ...Array.from(e.target.files)]);
                                            }}
                                        />
                                        <div className="mt-4 grid grid-cols-2 gap-3">



                                            {
                                                images.map((image) => (
                                                    <div key={image.id} className="flex items-center gap-3 rounded-md border border-gray-700 bg-[#0b1424] p-3">

                                                        <div className="flex gap-2">
                                                            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-700">
                                                                <img src={URL.createObjectURL(image)} alt="" />

                                                            </div>

                                                        </div>


                                                        <div className="flex-1">
                                                            <p className="text-sm text-white">
                                                                {image.name}
                                                            </p>


                                                        </div>
                                                        <div>
                                                            <button

                                                                type="button"
                                                                className=" flex text-gray-400 hover:text-red-500"
                                                            >
                                                                ✕
                                                            </button>
                                                        </div>



                                                    </div>


                                                ))
                                            }



                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-3 pt-4">

                                        <button
                                            onClick={() => setShowModal(false)}
                                            type="button"

                                            className="px-4 py-2 rounded-md bg-gray-700 text-white hover:bg-gray-600"
                                        >
                                            Cancelar
                                        </button>

                                        <button
                                            type="submit"
                                            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                                        >
                                            Añadir proyecto
                                        </button>

                                    </div>

                                </form>

                            </div>
                        </div>
                    )}
                </div>

                <div className="px-6 py-3 border-t border-[#1d2a40] 
                    text-gray-500 text-xs">
                    Total de proyectos: {project.length}
                </div>

            </div>


            {/* TECHNOLOGIES */}
            <div className=" bg-[#0d1525] border border-[#1d2a40] rounded-xl overflow-hidden mt-10   ">



                <div className="flex justify-between items-center px-6 py-4">
                    <h2 className="text-white text-lg font-semibold">
                        Tecnologías
                    </h2>

                    <button
                        onClick={() => setShowModalTechnologies(true)}
                        className="bg-[#4f35d4] hover:bg-[#6045e8] text-white 
                           px-4 py-2 rounded-lg text-sm">
                        + Añadir tecnología
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">

                        <thead className="bg-[#111c30] text-gray-400 uppercase text-xs">
                            <tr className="text-center">

                                <th className="px-5 py-4">
                                    ID
                                </th>

                                <th className="px-5 py-4">
                                    Tecnología
                                </th>

                                <th className="px-5 py-4">
                                    Icono
                                </th>

                                <th className="px-5 py-4">
                                    Proyectos
                                </th>

                                <th className="px-5 py-4">
                                    Acciones
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {technologies.map((technology) => (

                                <tr
                                    key={technology.id}
                                    className="border-t border-[#1d2a40]
                    hover:bg-[#111c30] transition"
                                >

                                    {/* ID */}
                                    <td className="px-5 py-5 text-center text-gray-500 font-medium">
                                        #{technology.id}
                                    </td>

                                    {/* Tecnología */}
                                    <td className="px-5 py-5 text-center">
                                        <span
                                            className="px-3 py-1.5 rounded-md
                            bg-[#14294b]
                            border border-[#243e66]
                            text-blue-400
                            font-medium"
                                        >
                                            {technology.name}
                                        </span>
                                    </td>

                                    {/* Icono */}
                                    <td className="px-5 py-5 text-center">

                                        <img
                                            src={technology.icon}
                                            alt={technology.name}
                                            className="w-10 h-10 object-contain mx-auto"
                                        />

                                    </td>

                                    {/* Proyectos */}
                                    <td className="px-5 py-5">

                                        <div className="flex flex-wrap justify-center gap-2">

                                            {technology.projectIds?.map((projectId) => (

                                                <span key={projectId}
                                                    className="px-2.5 py-1 rounded-md
                                    bg-[#14294b]
                                    border border-[#243e66]
                                    text-blue-400
                                    text-xs font-medium"
                                                >
                                                    {projectId}
                                                </span>

                                            ))}

                                        </div>

                                    </td>

                                    {/* Acciones */}
                                    <td className="px-5 py-5">

                                        <div className="flex justify-center gap-2">

                                            <button
                                                onClick={() => editTechnology(technology)}
                                                className="p-2.5 rounded-md
                                bg-[#14294b]
                                text-blue-400
                                hover:bg-[#1b3a68]
                                transition"
                                            >
                                                ✏️
                                            </button>

                                            <button
                                                onClick={() => { deleteTechnology(technology.id) }}

                                                className="p-2.5 rounded-md
                                bg-[#3a1820]
                                text-red-400
                                hover:bg-[#501d29]
                                transition"
                                            >
                                                🗑️
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>
                    {/* MODIFICAR TECNOLOGIA */}
                    {showModalUpdateTechnologies && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

                            <div className="w-full max-w-2xl rounded-xl bg-[#111c30] p-6 shadow-xl">

                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold text-white">
                                        Añadir proyecto
                                    </h2>

                                    <button
                                        onClick={() => setShowModalUpdateTechnologies(false)}
                                        className="text-gray-400 hover:text-red-400 text-xl"
                                    >
                                        ✕
                                    </button>
                                </div>

                                <form onSubmit={updateTechnology} className="space-y-4">

                                    <div>
                                        <label className="block mb-2 text-sm text-gray-400">
                                            Nombre
                                        </label>

                                        <input
                                            type="text"
                                            value={technologyData.name}
                                            onChange={(e) => setTechnologyData({ ...technologyData, name: e.target.value })}
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block mb-2 text-sm text-gray-400">
                                            Tipo tecnologia

                                        </label>

                                        <select

                                            value={technologyData.typeTechnology}
                                            onChange={(e) =>
                                                setTechnologyData({
                                                    ...technologyData,
                                                    typeTechnology: e.target.value
                                                })
                                            }
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        >
                                            <option value="">Selecciona un tipo</option>
                                            <option value="FRONTEND">Frontend</option>
                                            <option value="BACKEND">Backend</option>
                                            <option value="DATABASE">Base de datos</option>
                                            <option value="DEVOPS">Tools</option>
                                            <option value="OTHER">Otros</option>
                                        </select>
                                    </div>


                                    <div>
                                        <label
                                            htmlFor="icon"
                                            className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                                        >
                                            <span>+</span>
                                            Añadir imagen
                                        </label>
                                        {technologyData.icon && (
                                            <div className="mt-4 flex items-center gap-3 rounded-md border border-gray-700 bg-[#0b1424] p-3">

                                                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-700 overflow-hidden">

                                                    <img
                                                        src={
                                                            technologyData.icon instanceof File
                                                                ? URL.createObjectURL(technologyData.icon)
                                                                : technologyData.icon
                                                        }
                                                        alt={technologyData.name}
                                                        className="h-8 w-8 object-contain"
                                                    />

                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm text-white truncate">
                                                        {technologyData.icon instanceof File
                                                            ? technologyData.icon.name
                                                            : "Icono actual"}
                                                    </p>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setTechnologyData((prev) => ({
                                                            ...prev,
                                                            icon: null
                                                        }))
                                                       

                                                    }}
                                                    className="text-gray-400 hover:text-red-500"
                                                >
                                                    ✕
                                                </button>

                                            </div>
                                        )}

                                        <input
                                            id="icon"
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            className="w-full text-gray-400 hidden"
                                            onChange={(e) => {
                                                setTechnologyData({
                                                    ...technologyData,
                                                    icon: e.target.files[0]
                                                });
                                            }}


                                        />
                                        <div className="mt-4 grid grid-cols-2 gap-3">







                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-3 pt-4">

                                        <button
                                            onClick={() => setShowModalTechnologies(false)}
                                            type="button"

                                            className="px-4 py-2 rounded-md bg-gray-700 text-white hover:bg-gray-600"
                                        >
                                            Cancelar
                                        </button>

                                        <button
                                            type="submit"
                                            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                                        >
                                            Modificar
                                        </button>

                                    </div>

                                </form>

                            </div>
                        </div>
                    )}

                    {/* CREAR TECNOLOGIA */}
                    {showModalTechnologies && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

                            <div className="w-full max-w-2xl rounded-xl bg-[#111c30] p-6 shadow-xl">

                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold text-white">
                                        Añadir proyecto
                                    </h2>

                                    <button
                                        onClick={() => setShowModalTechnologies(false)}
                                        className="text-gray-400 hover:text-red-400 text-xl"
                                    >
                                        ✕
                                    </button>
                                </div>

                                <form onSubmit={createTechnology} className="space-y-4">

                                    <div>
                                        <label className="block mb-2 text-sm text-gray-400">
                                            Nombre
                                        </label>

                                        <input
                                            type="text"
                                            value={technologyData.name}
                                            onChange={(e) => setTechnologyData({ ...technologyData, name: e.target.value })}
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block mb-2 text-sm text-gray-400">
                                            Tipo tecnologia

                                        </label>

                                        <select

                                            value={technologyData.typeTechnology}
                                            onChange={(e) =>
                                                setTechnologyData({
                                                    ...technologyData,
                                                    typeTechnology: e.target.value
                                                })
                                            }
                                            className="w-full rounded-md bg-[#0b1424] border border-gray-700 px-4 py-2 text-white outline-none focus:border-blue-500"
                                        >
                                            <option value="">Selecciona un tipo</option>
                                            <option value="FRONTEND">Frontend</option>
                                            <option value="BACKEND">Backend</option>
                                            <option value="DATABASE">Base de datos</option>
                                            <option value="DEVOPS">Tools</option>
                                            <option value="OTHER">Otros</option>
                                        </select>
                                    </div>


                                    <div>
                                        <label
                                            htmlFor="icon"
                                            className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                                        >
                                            <span>+</span>
                                            Añadir imagen
                                        </label>
                                        {icon && (
                                            <div className="mt-4 flex items-center gap-3 rounded-md border border-gray-700 bg-[#0b1424] p-3">

                                                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-700">
                                                    <img
                                                        src={URL.createObjectURL(icon)}
                                                        alt={icon}
                                                        className="h-8 w-8 object-contain"
                                                    />
                                                </div>

                                                <div className="flex-1">
                                                    <p className="text-sm text-white">
                                                        {icon.name}
                                                    </p>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => setIcon(null)}
                                                    className="text-gray-400 hover:text-red-500"
                                                >
                                                    ✕
                                                </button>

                                            </div>
                                        )}

                                        <input
                                            id="icon"
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            className="w-full text-gray-400 hidden"
                                            onChange={(e) => {
                                                setIcon(e.target.files[0]);
                                            }}

                                        />
                                        <div className="mt-4 grid grid-cols-2 gap-3">







                                        </div>
                                    </div>

                                    <div className="flex justify-end gap-3 pt-4">

                                        <button
                                            onClick={() => setShowModalTechnologies(false)}
                                            type="button"

                                            className="px-4 py-2 rounded-md bg-gray-700 text-white hover:bg-gray-600"
                                        >
                                            Cancelar
                                        </button>

                                        <button
                                            type="submit"
                                            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                                        >
                                            Añadir technologia
                                        </button>

                                    </div>

                                </form>

                            </div>
                        </div>
                    )}
                </div>

                <div className="px-6 py-3 border-t border-[#1d2a40] 
                    text-gray-500 text-xs">
                    Total de proyectos: {technologies.length}
                </div>

            </div>

        </div>

    )
}