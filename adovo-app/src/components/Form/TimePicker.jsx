import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import styled from "styled-components";
import { format } from 'date-fns';
import TimePicker from '@ashwinthomas/react-time-picker-dropdown';

const StyledTimePicker = styled(TimePicker)`
  .form-control {
    width: 100%;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 16px;
    outline: none;
    box-sizing: border-box;
  }

  .fancy {
    font-weight: bold;
    margin-bottom: 10px;
    display: block;
  }

  .error {
    color: red;
    font-size: 12px;
    margin-top: 5px;
  }

  .react-time-picker__wrapper {
    display: flex;
    align-items: center;
  }

  .react-time-picker__inputGroup {
    display: flex;
    align-items: center;
    font-size: 16px;
  }

  .react-time-picker__inputGroup__input {
    width: 2em;
    padding: 5px;
    border: 1px solid #ccc;
    border-radius: 4px;
    margin-right: 5px;
  }

  .react-time-picker__inputGroup__divider {
    padding: 0 5px;
  }

  .react-time-picker__clock {
    margin-left: 10px;
    cursor: pointer;
  }

  .react-time-picker__button {
    display: none;
  }
`;

const TimePickerSelect = ({name, title, value, onChange, onBlur, error, touched, }) => {
    const [time, setTime] = useState('');
    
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
        onChange(name, selectedTime.toUpperCase());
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
            <StyledTimePicker
                defaultValue = ""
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
