import React from 'react';
import { Field } from 'formik';

const Checkbox = ({ name, label, value }) => {
  return (
    <div className="form-check">
      <Field
        type="checkbox"
        name={name}
        value={value}
        className="form-check-input"
      />
      <label className="form-check-label fancy" htmlFor="traffic_sources1">
        {label}
      </label>
    </div>
  );
};

export default Checkbox;
