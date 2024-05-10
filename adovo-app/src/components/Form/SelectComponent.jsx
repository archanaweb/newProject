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

        .multiSelect__single-value{
            font-size: 13px;
        }
    }

    .multiSelect__placeholder{
        font-size: 14px;
    }

    .multiSelect__menu{
        font-size: 13px;
        border-radius: 2px;

        .multiSelect__option--is-selected{
            background-color: #DEEBFF;
            color: #6c757d;
        }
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

const SelectComponent = ({options, name, value, onChange, onBlur, error, touched}) => {
    const [selected, setSelected] = useState(null);
    const animatedComponents = makeAnimated();
    
    useEffect(() => {
        const selectedValue = options.find(option => value === option.value);
        setSelected(selectedValue);    
    }, [options, value]);

    const handleChange = (selectedOption) => {
        // this is going to call setFieldValue and manually update values.topcis
        if(selectedOption){
            onChange(name, selectedOption.value);
        } else {
            onChange(name, '');    
        }
    };

    const handleBlur = () => {
        // this is going to call setFieldTouched and manually update touched.topcis
        onBlur(name, true);
    };

    return (
        <SelectWrapper>
            <Select
                options={options}
                onChange={handleChange}
                onBlur={handleBlur}
                value={selected}
                classNamePrefix="multiSelect"
                components={animatedComponents}
                isClearable={true}
            />
            {!!error && touched && (
                <div className='error'>{error}</div>
            )}    
        </SelectWrapper>
    )
}

export default SelectComponent
