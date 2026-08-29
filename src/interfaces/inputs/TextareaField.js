import React from 'react';

const TextareaField = ({ label, name, mandatory, placeholder, value, onChange, error, rows = 4 }) => {
  return (
    <>
      <div className="d-flex align-items-start">
        <span className="txt-mandatory" style={{ width: '1rem', display: 'inline-block' }}>
          {mandatory ? '*' : ''}
        </span>
        <div className="input-box w-100">
          <textarea
            id={name}
            name={name}
            className="form-control"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
          />
        </div>
      </div>
      {error && <small className="text-danger ms-3">{error}</small>}
    </>
  );
};

export default TextareaField;
