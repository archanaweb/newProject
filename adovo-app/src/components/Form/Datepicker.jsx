import React, { useState, useEffect } from "react";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import styled from "styled-components";
import { format } from 'date-fns';

const DatepickerWrapper = styled.div`
    .react-datepicker{
        border-radius: 4px;
        background: #fff;
        border: none;
        font-family: inherit;
        font-weight: 600;
        font-size: 12px;
        color: rgba(0, 0, 0, 0.6);
        box-shadow: rgb(0 0 0 / 20%) 0px 5px 5px -3px, rgb(0 0 0 / 14%) 0px 8px 10px 1px, rgb(0 0 0 / 12%) 0px 3px 14px 2px;
    }

    .react-datepicker__header{
        background-color: #ffffff;
    }

    .react-datepicker__navigation{
        top: 8px;
    }

    .react-datepicker__day-name, .react-datepicker__day, .react-datepicker__time-name{
        color: #424141;
    }

    .react-datepicker__year-read-view--down-arrow, .react-datepicker__month-read-view--down-arrow, .react-datepicker__month-year-read-view--down-arrow, .react-datepicker__navigation-icon::before{
        border-color: #1d76f9;
        border-style: solid;
        border-width: 2px 2px 0 0;
        content: "";
        display: block;
        height: 8px;
        position: absolute;
        top: 6px;
        width: 8px;
    }

    .react-datepicker__current-month, .react-datepicker-time__header, .react-datepicker-year-header{
        color: #1a2027;
        font-size: 13px;
    }

    .react-datepicker__day:hover, .react-datepicker__month-text:hover, .react-datepicker__quarter-text:hover, .react-datepicker__year-text:hover{
        border-radius: 20px;
    }

    button:focus{
        outline:none;
    }

    .react-datepicker__day--selected, .react-datepicker__day--keyboard-selected, .react-datepicker__month-text--keyboard-selected, .react-datepicker__quarter-text--keyboard-selected, .react-datepicker__year-text--keyboard-selected{
        border-radius: 20px;
        background-color: #1d76f9;
    }
    
`

const Datepicker = ({name, title, value, onChange, onBlur, error, touched, }) => {
    const [date, setDate] = useState(new Date());
    
    useEffect(() => {
        if(value) {
            // console.log('datevalue',)
            setDate(new Date(value));
        } else {
            onChange(name, new Date().toISOString().split('T')[0]);
            
        }
    }, [value]);


    const handleChange = (selectedDate) => {
        console.log('selected date<><>', selectedDate)
        const formattedDate = format(selectedDate, 'yyyy-MM-dd hh:mm:ss aa')
        console.log('formatted date<><>', formattedDate.toLowerCase())
        // this is going to call setFieldValue and manually update values.topcis
        onChange(name, formattedDate.toLowerCase());
    };

    const handleBlur = () => {
        // this is going to call setFieldTouched and manually update touched.topcis
        onBlur(name, true);
    };

    return (
        <DatepickerWrapper>
            <label className="fancy">{title}</label>
            <DatePicker type="text" className="form-control" selected={date} onChange={(date) => handleChange(date)} onBlur={handleBlur} timeFormat="HH:mm:ss"
                                showTimeSelect dateFormat="dd-MM-yyyy HH:mm:ss"/>
            {!!error && touched && (
                <div className='error'>{error}</div>
            )} 
        </DatepickerWrapper>
    )
}

export default Datepicker
