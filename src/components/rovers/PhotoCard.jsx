import { formatVisible } from "../../utils/formatDate"

function PhotoCard({ photo }) {
    return (
        <div className="btn relative flex justify-center items-center border border-gray-300 h-96 cursor-pointer" onClick={()=>document.getElementById(`my_modal_${photo.id}`).showModal()}>
            <img src={photo.img_src} alt={`Photo taken by ${photo.rover.name} on ${photo.earth_date}`} className="object-cover h-full w-full" />
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2">
                <p className="font-bold">ID: {photo.id}</p>
                <p className="font-bold float-right">{photo.rover.name}</p>
                <p>{formatVisible(photo.earth_date)}</p>
            </div>
        </div>
    )
}

export default PhotoCard;