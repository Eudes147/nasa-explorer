import { useState,useEffect } from "react";

import NavBar  from "../components/common/Navbar";
import ApodCard from "../components/apod/ApodCard";
import ApodDatePicker from "../components/apod/ApodDatePicker";

import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage"

import { useNasaApi } from '../hooks/useNasaAPI';
import { useLocalStorage } from "../hooks/useLocalStorage";
import { fetchApod } from "../services/nasaAPI";
import  { formatDate,formatVisible } from '../utils/formatDate';


function Apod() {
    const [date,setDate] = useState(formatDate())
    const { data, loading, erreur, apiCall,redefine } = useNasaApi(fetchApod)

    const { setItem, getItem, removeItem }=useLocalStorage();


    const sansDoublons = (tab)=>{
        const map = new Map();
        tab.forEach(item => map.set(item.date, item));
        return [...map.values()];
    }
    const loadData =  async()=>{
            const cacheData=getItem('apod');
            const result = cacheData ? cacheData.find(item=>item?.date === date) : null
            

            if(result) {
                redefine('data',result)
            }
            else {
                await apiCall(date)
                setItem("apod",sansDoublons([...cacheData, data]))
            }
        
        }
    useEffect(()=>{
        loadData()
    },[date])
    console.log(date)
    if(loading) return(
        <div>
            <NavBar actualPage="apod"></NavBar>
            <div className="flex justify-center items-center">
                <Loader/>
            </div>
        </div>
    )

    if(erreur) return(
        <div>
            <NavBar actualPage="apod"></NavBar>
            <ErrorMessage err={erreur} onRetry={()=>loadData()} />
        </div>
    )

    if( data) {
        return(<>
        <NavBar actualPage="apod"></NavBar>
        <div className="flex flex-col justify-center items-center min-h-screen mt-10 gap-10 relative">
            <h1 className="text-4xl font-bold text-center mt-10">Image Astronomique du jour ({formatVisible(date)})</h1>
            <ApodDatePicker date={date} setDate={setDate} />
            <ApodCard apod={data} />
        </div>
        
    </>)}
}

export default Apod