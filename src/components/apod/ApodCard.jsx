// Ici l'apod contient l'url , le titre , la date et la description de l'apod
function ApodCard({ apod }) {
    return(
        <div className="card bg-base-100 w-full shadow-sm z-5">
            <figure className=" m-auto overflow-y-scroll w-1/2 h-96">
                {apod.media_type === "image" ? <img src={apod.url} alt={apod.title} className="w-full object-cover" loading='lazy'/> : <video src={apod.url} controls style={{ width: "100%", borderRadius: "8px" }}>Votre navigateur ne supporte pas la lecture vidéo.</video>}
            </figure>
            <div className="card-body">
                <h2 className="card-title text-2xl">
                {apod.title}
                <div className="badge badge-primary text-sm p-4">{apod.date}</div>
                </h2>
                <p className="text-base/8">{apod.explanation}</p>
                <div className="card-actions justify-end">
                {apod.copyright && (
                    <h4 className=""><strong>COPYRIGHT:</strong> {apod.copyright}</h4>
                )}
                </div>
            </div>
        </div>
    )
}

export default ApodCard