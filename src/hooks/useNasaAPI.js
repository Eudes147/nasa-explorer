import { useState } from 'react';

// Ici est défini un hook personnalisé pour interagir avec l'api de la NASA

export const useNasaApi = (callApi) => {
    const [data,setData] = useState(null);
    const [loading,setLoading] = useState(false);
    const [erreur,setError] = useState(null);

    // Appeler la fonction pour récuperer les données de l'API
    const apiCall = async (...args) => {
        try {
            setLoading(true);
            setError(null);
            setData(null);
            const response = await callApi(...args)
            setData(response)
        }
        catch(error){
            setError(error || "Une erreur est survenue lors de la récupération des données.")
            setData(null)
            console.error(error)
        }
        finally {
            setLoading(false)
        }
    }

    const redefine = (id, value)=>{
        if(id=="data") {
            setData(value)
        }
        else if(id=="loading"){
            setLoading(value)
        }
        else if(id=="erreur") {
            setError(value)
        }
    }

    return { data,loading, erreur, apiCall, redefine }

}