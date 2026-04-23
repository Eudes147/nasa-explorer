import axios from 'axios';

// Ici sont définies les fonctions pourintergir avec l'API de la NASA, pour récupérer les données de celles-ci.
const API_KEY = import.meta.env.VITE_NASA_API_KEY; // Récupération de la clé API depuis les variables d'environnement

export const fetchApod = async(date) =>{
  try{
    const response = await axios.get(`https://api.nasa.gov/planetary/apod`,{
        params: {
            api_key: API_KEY,
            date: date
        }
    })
    return response.data;
  }
  catch(error) {
    if(error.response){
      const { status, data } = error.response;
      if(status == 400) throw new Error(data.msg)

      if(status == 403) throw new Error("Clé API invalide ou manquante.")
        
      if(status == 404) throw new Error("Aucune donnée trouvée pour la date.")
    
      if(status == 429) throw new Error("Quota d'API dépassée. Réessayez dans une heure.")
    
      throw new Error(`Erreur Serveur: ${status}`)    
    }
    if(error.request) throw new Error("Pas de Connexion Internet")
    
    throw new Error('Une erreur est survenue lors de la récupération des données.')
      
  }
    
}


export const fetchRoverPhotos = async(rover, date) => {
  try{
    const response = await axios.get(
      `https://api.nasa.gov/mars-photos/api/v1/rovers/${rover}/photos`,
     {
        params: {
          earth_date: date,
          api_key: API_KEY,
        },
      }
      );

    return response.data
  }
  catch(error) {
    if(error.response){
      const { status, data } = error.response;
      if(status == 400) throw new Error(data.msg)

      if(status == 403) throw new Error("Clé API invalide ou manquante.")
        
      if(status == 404) throw new Error("Aucune donnée trouvée pour la date.")
    
      if(status == 429) throw new Error("Quota d'API dépassée. Réessayez dans une heure.")
    
      throw new Error(`Erreur Serveur: ${status}`)    
    }
    if(error.request) throw new Error("Pas de Connexion Internet")
    
    throw new Error('Une erreur inconnue est survenue lors de la récupération des données.')
      
  }
};
