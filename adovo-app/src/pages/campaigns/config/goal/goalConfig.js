import * as Yup from 'yup';
import {REQ_FIELD_ERROR_MSG } from '../../../../constants/constants';
export const goalInitialValues = {
    goalTitle: '',
    paymentType: '',
    paymentCurrency: '',
    revenue: '',
    payout: '',
    status: '',
}
export const validationSchema = Yup.object({
    paymentType: Yup.string()
        .required(REQ_FIELD_ERROR_MSG), 
    paymentCurrency: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),   
    revenue: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),      
    payout: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),  
    goalTitle: Yup.string()
        .required(REQ_FIELD_ERROR_MSG), 
    status: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),  
    
});

export const StatusOptions = [
    { value: 'ACTIVE', label: 'Active' },
    { value: 'INACTIVE', label: 'InActive' },
];

export const PaymentTypeOptions = [
    { value: 'CPC', label: 'CPC (Fixed Payout)' },
    { value: 'CPL', label: 'CPL (Fixed Payout)' },
    { value: 'CPS', label: 'CPS (Revenue Share)' },
    { value: 'CPI', label: 'CPI (Fixed Payout)' },
    { value: 'CPA', label: 'CPA (Fixed Payout)' },
];

export const PaymentCurrencyOptions = [
    { value: 'USD', label: 'USD' },
    { value: 'EURO', label: 'EURO' },
    { value: 'GBP', label: 'GBP' },
    { value: 'AUD', label: 'AUD' },
    { value: 'INR', label: 'INR' },
];


