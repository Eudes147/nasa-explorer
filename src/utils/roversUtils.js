import mockData from "./rovers-mock.json";

export const getRovers = ()=>{
    const roversList = mockData.roversList;
    return roversList;
}



export const getmarsPhotos = (rover)=>{
    const roversPhotos = mockData.marsPhotos[rover].photos || []
    return roversPhotos
}

export const getDates =(rover)=>{
    const dates = mockData.marsPhotos[rover].photos.map(p=>p.earth_date)
    return dates
}