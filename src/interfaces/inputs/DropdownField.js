import React from 'react';

const DropdownField = ({ label, name, mandatory, placeholder, value, onChange, error, options = [] }) => {
  return (
    <>
      <div className='d-flex align-items-center'>
        <span className="txt-mandatory" style={{ width: '1rem', display: 'inline-block' }}>
          {mandatory ? '*' : ''}
        </span>
        <div className='input-box w-100'>
          <select
            id={name}
            name={name}
            className="form-control"
            value={value}
            onChange={onChange}
          >
            <option value="">{placeholder || '-- Select --'}</option>
            {options.map((opt, index) => (
              <option key={index} value={opt.value}>
                {opt.label}
            </option>
            ))}
          </select>
        </div>
      </div>
      {error && <small className="text-danger ms-3">{error}</small>}
    </>
  );
};

export default DropdownField;
