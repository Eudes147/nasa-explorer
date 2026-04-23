import { Aperture,Telescope } from "lucide-react";
import NavBar  from "../components/common/Navbar";

function Home() {
    return(<>
        <NavBar actualPage="accueil"></NavBar>
        <div className="flex flex-col gap-10 justify-center items-center w-screen h-screen bg-[url(./assets/background.jpg)]">
            <h1 className="text-white text-5xl">Bienvenue sur la page de Consultation des infos de la Nasa.</h1>
            <h3 className="text-2xl">Faites la visite des étoiles et découvrez les secrets de l'univers..</h3>
            <div className="w-100 flex gap-15 justify-center items-center">
                <a href="/apod" className="btn btn-info text-2xl p-8 rounded-lg"><Aperture></Aperture> Commencer l'exploration de l'APOD</a>
                <a href="/rovers" className="btn btn-soft btn-info text-2xl p-8 rounded-lg"><Telescope></Telescope> Découvrir les différents rovers.</a>
            </div>
        </div>
    </>)
}

export default Home