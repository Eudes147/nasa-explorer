import { useState,useEffect } from "react";
import { getRovers, getDates, getmarsPhotos } from "../utils/roversUtils"

import NavBar  from "../components/common/Navbar";
import RoverSelector from "../components/rovers/RoverSelector"
import RoverDateSelector  from "../components/rovers/RoverDateSelector";
import PhotoGrid from "../components/rovers/PhotoGrid";
function Rovers() {
    const roversList = getRovers()
    const rovers= roversList.map(rover=>rover.name)
    const [rover, setRover] = useState('curiosity');
    const [date, setDate] = useState(getmarsPhotos("curiosity")[0].earth_date);
    const photos = getmarsPhotos(rover.toLowerCase())
    let dates= ["Tous",...new Set(getDates(rover.toLowerCase()))]

    useEffect(()=>{
        dates= [...new Set(getDates(rover.toLowerCase()))]
    },[rover])
    return <>
        <NavBar actualPage="rovers"></NavBar>
        <div className="flex flex-col justify-start items-center min-h-screen mt-10 gap-10 relative">
            <h1 className="text-4xl font-bold text-center mt-10">Rovers</h1>
            <div className="flex justify-end items-center w-full gap-5">
                <RoverSelector rovers={rovers} rover={rover} setSelectedRover={setRover}></RoverSelector>
                <RoverDateSelector dates={dates} date={date} setSelectedDate={setDate}></RoverDateSelector>
            </div>
            <PhotoGrid photos={photos} date={date}></PhotoGrid>
            <div className="join mb-5">
                <input
                    className="join-item btn btn-square"
                    type="radio"
                    name="options"
                    aria-label="1"
                    checked="checked" />
                <input className="join-item btn btn-square" type="radio" name="options" aria-label="2" />
                <input className="join-item btn btn-square" type="radio" name="options" aria-label="3" />
                <input className="join-item btn btn-square" type="radio" name="options" aria-label="4" />
            </div>
        </div>
    </>
}

export default Rovers