import React from 'react';
import { Field } from 'formik';

const Radio = ({name, label, value }) => {
   return (
    <div className="form-check form-check-inline w-auto">
        <Field type="radio" name={`${name}`} value={value} className="form-check-input"/>
        <label className="form-check-label fancy" htmlFor="objective">{label}</label>
    </div>
   );
}

export default Radio;
