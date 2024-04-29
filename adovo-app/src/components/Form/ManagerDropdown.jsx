import React from 'react';
import { useSelector } from 'react-redux';
import { Field,  ErrorMessage} from 'formik';

import SelectComponent from './SelectComponent';

const ManagerDropdown = ({name, value, onChange, onBlur, error, touched}) => {
    const users = useSelector(state => state.userDetail.dropdownUsers);
    return (
        <div className="col-md-12 mb-2">
            <label className="fancy">Manager<span className="redstar">*</span></label>
            <SelectComponent 
                options={users} 
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                error={error}
                touched={touched}/>
            {/* <Field name="manager" as="select" className="form-control">
                <option value="">Select Manager</option>
                {users? users.map(item => <option key={item.key} value={item.key}>{item.value}</option>): null}
            </Field> 
            <ErrorMessage name="manager">
                {errorMsg => <div className='error'>{errorMsg}</div>}   
            </ErrorMessage> */}
        </div>
    )
}

export default ManagerDropdown
