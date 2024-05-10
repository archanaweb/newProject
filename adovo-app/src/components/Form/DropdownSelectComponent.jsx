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

const DropdownSelectComponent = ({options, value, onChange}) => {
    const [selected, setSelected] = useState(null);
    const animatedComponents = makeAnimated();
    
    useEffect(() => {
        const selectedValue = options.find(option => value === option.value);
        setSelected(selectedValue);    
    }, [options, value]);

    const handleChange = (selectedOption) => {
        if(selectedOption) {
            onChange(selectedOption.value);
        } else {
            onChange('') ;   
        }
    };

    return (
        <SelectWrapper>
            <Select
                options={options}
                onChange={handleChange}
                value={selected}
                classNamePrefix="multiSelect"
                components={animatedComponents}
                isClearable={true}
            />
        </SelectWrapper>
    )
}

export default DropdownSelectComponent
