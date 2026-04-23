

function RoverSelector({ rovers, rover, setSelectedRover}) {
    return <div className="form-control w-full max-w-xs">
        <select value={rover} className="select outline-none" onChange={(e) => setSelectedRover(e.target.value)}>
            <option disabled={true} value="">Choisissez un Rover</option>
            {
                rovers.map(r=>(
                    <option key={r} value={r}>
                        {r}
                    </option>
                ))
            }
        </select>
    </div>
}

export default RoverSelector;