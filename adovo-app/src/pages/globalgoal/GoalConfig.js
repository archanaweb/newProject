import React from 'react';
import { format } from 'date-fns';
import * as Yup from 'yup';

import { REQ_FIELD_ERROR_MSG } from '../../constants/constants';


export const columnConfig = [
    {
        Header: 'Title',
        accessor: 'name',
    },   
    {
        Header: 'Created',
        accessor: 'createdAt',
        Cell: ({ value }) => {
            return (<>
                <span>{format(new Date(value), 'dd-MM-yyyy')}</span><br/>
                <span>{format(new Date(value), 'HH:mm:ss')}</span>
            </>)
        }
    }
];

export const goalInitialValues = {
    name: ''
}

export const validationSchema = Yup.object({
    
    name: Yup.string()
        .required(REQ_FIELD_ERROR_MSG)
});