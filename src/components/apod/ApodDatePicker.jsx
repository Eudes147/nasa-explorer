import { useState,useRef,useEffect } from 'react';
import  { formatDate } from '../../utils/formatDate';

import "cally";

function ApodDatePicker({ date, setDate }) {
    const callyRef = useRef(null);
    const popoverRef = useRef(null);
    const onDateChange = (newDate) =>{
        setDate(newDate);
    }

    useEffect(() => {
        const calendar = callyRef.current;
        const handleChange = (e) => {
            const newDate = calendar.value;
            onDateChange(newDate);
            popoverRef.current.hidePopover();
        };

        calendar.addEventListener("change", handleChange);

        return () => {
            calendar.removeEventListener("change", handleChange);
        };
    }, [date]);
    return (
        <div className="form-control w-full max-w-xs">
            <button popoverTarget="cally-popover1" popoverTargetAction="toggle" className="input outline-none" id="cally1">
                {date}
            </button>

            <div popover="auto" ref={popoverRef} id="cally-popover1" className="dropdown bg-base-100 rounded-box shadow-lg">
                <calendar-date ref={callyRef} className="cally" min="1995-06-16" max={formatDate()}>
                    <svg aria-label="Previous" className="fill-current size-4" slot="previous" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M15.75 19.5 8.25 12l7.5-7.5"></path></svg>
                    <svg aria-label="Next" className="fill-current size-4" slot="next" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="m8.25 4.5 7.5 7.5-7.5 7.5"></path></svg>
                    <calendar-month></calendar-month>
                </calendar-date>
            </div>
        </div>
    )
}

export default ApodDatePicker;