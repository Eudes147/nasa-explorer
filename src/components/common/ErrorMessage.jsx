import { RefreshCcw } from "lucide-react";

function ErrorMessage({err, onRetry}) {

    console.error(err)
    return(<div className="flex flex-col items-center justify-center w-screen min-h-screen gap-5">
        <h3 className="text-xl">
            Veuillez réessayer plus tard.
        </h3>
        <p className="text-error font-bold">{err.message}</p>

        <button className="btn btn-error" onClick={onRetry}>
            <RefreshCcw />
            Réessayer
        </button>
    </div>)
}

export default ErrorMessage;