import { House,Rocket, Telescope } from 'lucide-react'

function Navbar({ actualPage }) {
    return(
        <div className="fixed top-3 navbar bg-base-100 shadow-sm z-2">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl">
                    <img src="src/assets/favicon-192.png" width="64" height="64" alt="" />
                </a>
            </div>
            <div className="flex-none">
                <a href="/" className={`btn btn-primary mx-3 ${actualPage != "accueil" ? "btn-soft" : ""}`}><House></House>Accueil</a>
                <a href="/apod" className={`btn btn-primary mx-3 ${actualPage != "apod" ? "btn-soft" : ""}`}><Rocket></Rocket>APOD</a>
                <a href="/rovers" className={`btn btn-primary mx-3 ${actualPage != "rovers" ? "btn-soft" : ""}`}><Telescope></Telescope>Rovers</a>
            </div>
        </div>
    )
}

export default Navbar