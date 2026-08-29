import React from 'react';

const InputTextField = ({ label, name, type = 'text', mandatory, placeholder, value, onChange, error }) => {
  return (
    <>
      <div className='d-flex align-items-center'>
        <span className="txt-mandatory" style={{ width: '1rem', display: 'inline-block' }}>
          {mandatory ? '*' : ''}
        </span>
        <>
          <div className='input-box w-100'>
            {/* <label className='mb-0 ms-2 txt-black font-medium' htmlFor={name}>{label}</label> */}
            <input
              id={name}
              type={type}
              name={name}
              className="form-control"
              value={value}
              onChange={onChange}
              placeholder={placeholder}
            />
          </div>
        </>
      </div>
      {error && <small className="text-danger ms-3">{error}</small>}
      
    </>
  );
};

export default InputTextField;
