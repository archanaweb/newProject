import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import styled from "styled-components";
import { format } from 'date-fns';
import TimePicker from '@ashwinthomas/react-time-picker-dropdown';

const TimePickerSelect = ({name, title, value, onChange, onBlur, error, touched, }) => {
    const [time, setTime] = useState('00:00:00');
    
    useEffect(() => {
        if(value) {
            setTime(value);
        } else {
            onChange(name, value);
        }
    }, [value]);


    const handleInputChange = (selectedTime) => {
        console.log("Time selected is: ", selectedTime)
        // const formattedDate = format(selectedDate, 'yyyy-MM-dd hh:mm:ss aa')
        // this is going to call setFieldValue and manually update values.topcis
        onChange(name, selectedTime);
    };
    const handleTimeChange = (selectedTime) => {
        console.log('selected time<>', selectedTime)
        // const formattedDate = format(selectedDate, 'yyyy-MM-dd hh:mm:ss aa')
        // this is going to call setFieldValue and manually update values.topcis
        setTime(selectedTime)
    };


    const handleBlur = () => {
        // this is going to call setFieldTouched and manually update touched.topcis
        onBlur(name, true);
    };

    return (
        <div>
            <label className="fancy">{title}</label>
            <TimePicker
                defaultValue = "10 : 00: 00 am"
                placeholder="hh : mm : ss a"
                useTwelveHourFormat={true}
                showClockIcon={true}
                showCloseIcon={false}
                className="form-control" 
                selected={time} 
                onTimeChange={handleTimeChange} 
                onInputChange={handleInputChange}
                onBlur={handleBlur} 
                allowBackdrop={true}/>
            {!!error && touched && (
                <div className='error'>{error}</div>
            )} 
        </div>
    )
}

export default TimePickerSelect
