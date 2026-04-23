import { formatVisible } from "../../utils/formatDate"

// Image Import
import background from "../../assets/background.jpg"

function PhotoModal({ photo }) {
    return (
       <dialog id={`my_modal_${photo.id}`} className="modal">
            <div className="relative modal-box w-screen max-w-5xl">
                <h3 className="font-bold text-3xl">{photo.rover.name}</h3>
                <p className="py-4"><strong>Date de la prise: </strong>{formatVisible(photo.earth_date)}</p>
                <div className="modal-action">
                <form method="dialog" className="w-full ">
                    <p className="flex justify-center text-center"><img src={background} alt="Background" className="w-1/2 h-96" /></p>
                    {/* if there is a button, it will close the modal */}
                    <div className="camera py-5">
                        <p className="text-2xl font-bold text-info">INFOS CAMERA</p>
                        <p className="text-xl">#{photo.camera.id} Camera: <br /> <strong>{photo.camera.name}</strong>({photo.camera.full_name})</p>
                        <p className="text-xl "><strong>SOL: </strong>{photo.sol}</p>
                    </div>
                    <button className="btn absolute top-1 right-1 outline-none">❌</button>
                </form>
                </div>
            </div>
        </dialog>
        
    )
}

export default PhotoModal;