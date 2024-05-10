import React, {useEffect, useState} from 'react';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import styled from "styled-components";

const SelectWrapper = styled.div`
    .multiSelect__control{
        border-radius: 6px;
        border: 1.3px solid #a5a7a9;
        font-size: 13px;
        cursor: pointer;
    }

    .multiSelect__placeholder{
        font-size: 14px;
    }

    .multiSelect__menu{
        font-size: 13px;
        border-radius: 2px;
    }

    .multiSelect__indicators{

        .multiSelect__indicator-separator{
            background-color: #fff;
        }

        svg{
            width:15px;
        }
    }
`

const MultiSelectComponent = ({options, name, value, onChange, onBlur, error, touched}) => {
    const [selected, setSelected] = useState([]);
    const animatedComponents = makeAnimated();
    
    useEffect(() => {
        if(Array.isArray(value) && value.length > 0) {
            setSelected(options.filter(option => value.includes(option.value))); 
        } else if(Array.isArray(value) && value.length === 0) {
            setSelected([]);
        }  
    }, [options, value]);

    const handleChange = (selectedOptions) => {
        // this is going to call setFieldValue and manually update values
        if(selectedOptions.length > 0){
            onChange(name, selectedOptions.map(selectedOption => selectedOption.value));
        } else {
            onChange(name, []);    
        }
    };

    const handleBlur = () => {
        // this is going to call setFieldTouched and manually update touched
        onBlur(name, true);
    };

    return (
        <SelectWrapper>
            <Select
                options={options}
                isMulti
                onChange={handleChange}
                onBlur={handleBlur}
                value={selected}
                classNamePrefix="multiSelect"
                components={animatedComponents}
                closeMenuOnSelect={false}
            />
            {!!error && touched && (
                <div className='error'>{error}</div>
            )}    
        </SelectWrapper>
    )
}

export default MultiSelectComponent
