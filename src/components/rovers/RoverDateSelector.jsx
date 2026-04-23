import { formatVisible } from '../../utils/formatDate'

function RoverDateSelector({ dates, date, setSelectedDate }) {
    
    return <div className="form-control w-full max-w-xs">
        <select value={date} className="select outline-none" onChange={(e) => setSelectedDate(e.target.value)}>
            <option disabled={true} value="">Choisissez une Date</option>
            {
                dates.map((d,index)=>{
                    if(d == "Tous"){
                        return (
                            <option key={index} value={"tous"}>
                                Tous
                            </option>
                        )
                    }
                    else {
                        return (
                            <option key={index} value={d}>
                                {formatVisible(d)}
                            </option>
                        )
                    }
                })
            }
        </select>
    </div>
}

export default RoverDateSelector;