import * as Yup from 'yup';
import { REQ_FIELD_ERROR_MSG } from '../../../../constants/constants';


export const landingPageInitialValues = {
    title: '',
    status: '',
    url: ''
}

export const validationSchema = Yup.object({
    
    title: Yup.string()
        .min(2, 'Minimum should be 2 characters')
        .required(REQ_FIELD_ERROR_MSG),
    status: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),
    url: Yup.string()      
        .required(REQ_FIELD_ERROR_MSG),    
    
});

export const StatusOptions = [
    { value: 'ACTIVE', label: 'Active' },
    { value: 'INACTIVE', label: 'InActive' },
];


