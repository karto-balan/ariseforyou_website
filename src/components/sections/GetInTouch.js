import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify'; // ✅ For notifications
import Arise4uBlackLogo from '../../assets/images/logo/arise logo-01 1.svg';
import BlackBorderImage from '../../assets/images/ARISE WEBSITE_microsite-21.png';
import SocialMediaLinkedIn from '../../assets/images/socialmedia/linkedin.svg';
import SocialMediaFacebook from '../../assets/images/socialmedia/facebook.svg';
import SocialMediaInstagram from '../../assets/images/socialmedia/insta.svg';
import twitter from '../../assets/images/socialmedia/SM Icons-03.png'
import InputTextField from '../../interfaces/inputs/InputTextField';
import TextareaField from '../../interfaces/inputs/TextareaField';
import '../../assets/styles/getintouch.css';
import { Link } from 'react-router-dom';

const GetInTouch = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    education: '',
    degreeName: '',
    institutionName: '',
    city: '',
    state: '',
    mobile: '',
    email: '',
    description: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'mobile') {
      // Allow only numbers, limit to 10
      if (/^\d{0,10}$/.test(value)) {
        setFormData(prev => ({ ...prev, [name]: value }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };


  const validateForm = () => {
    let tempErrors = {};

    if (!formData.name) tempErrors.name = 'Name is required';
    if (!formData.education) tempErrors.education = 'Educational Level is required';
    if (!formData.degreeName) tempErrors.degreeName = 'Degree Name is required';
    if (!formData.institutionName) tempErrors.institutionName = 'Institution Name is required';
    if (!formData.city) tempErrors.city = 'City is required';
    if (!formData.state) tempErrors.state = 'State is required';
    if (!formData.mobile || !/^\d{10}$/.test(formData.mobile))
      tempErrors.mobile = 'Enter valid 10-digit mobile number';
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email))
      tempErrors.email = 'Enter valid email';
    if (!formData.description) tempErrors.description = 'Description is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix errors before submitting.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        educational_level: formData.education,
        degree_name: formData.degreeName,
        institution_name: formData.institutionName,
        city: formData.city,
        state: formData.state,
        mobile_number: formData.mobile,
        email: formData.email,
        description: formData.description,
      };

      const response = await axios.post('https://prodapi.ariseforyou.com/api/get-in-touch', payload);

      if (response.data.success) {
        toast.success('Form submitted successfully!');
        setFormData({
          name: '',
          education: '',
          degreeName: '',
          institutionName: '',
          city: '',
          state: '',
          mobile: '',
          email: '',
          description: '',
        });
        navigate('/'); // redirect if needed
      } else {
        toast.error(response.data.message || 'Something went wrong.');
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to submit the form.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className='black-border-img-box-two'>
        <img src={BlackBorderImage} alt='Black Border Image' />
      </div>
      <section id='getintouch' className='getintouch-section'>
        <div className='custom-padding-two'>
          <div className="mt-5 mx-0 py-0">
            <div className="row mx-0">
              {/* Left Column */}
              <div className="col-4 p-0">
                <p className='mb-0 txt-red font-bold fs-1'>Get in touch</p>
                <p className='mb-0 txt-black font-bold fs-5 mt-3'>Got a question?</p> <br />
                <p className='mb-0 txt-black font-regular fs-5 mt-minus-15'>You might find the answers at our <Link to="/faq">FAQs page</Link>.</p>
                <p className='mb-0 txt-black font-regular fs-5 mt-3'>Otherwise, you can reach us at</p>
                <p className='mb-0 txt-black font-regular fs-5 mt-3'><a href="mailto:contact@ariseforyou.com" className="email-link">
                  contact@ariseforyou.com
                </a>{' '}
                  or on social media.</p>
                <div className='d-flex justify-content-start align-items-center mt-5'>
                  <a href="https://www.linkedin.com/company/arise4uofficial/" target="_blank" rel="noopener noreferrer" className='social-meida-box bg-red me-5'>
                    <img src={SocialMediaLinkedIn} alt='LinkedIn' />
                  </a>
                  <a href="https://www.facebook.com/arise4uofficial" target="_blank" rel="noopener noreferrer" className='social-meida-box-two bg-red me-5'>
                    <img src={SocialMediaFacebook} alt='Facebook' />
                  </a>
                  <a href=" https://www.instagram.com/arise4uofficial/" target="_blank" rel="noopener noreferrer" className='social-meida-box bg-red me-5'>
                    <img src={SocialMediaInstagram} alt='Instagram' />
                  </a>
                  <a href="https://x.com/arise4uofficial" target="_blank" rel="noopener noreferrer" className='social-meida-box bg-red'>
                    <img src={twitter} alt='Instagram' />
                  </a>
                </div>
              </div>

              {/* Right Column (Form) */}
              <div className="col-8 getintouch-inputs">
                <div className='m-3'>
                  <form className="m-3" onSubmit={handleSubmit}>
                    <p className='mb-0 txt-red font-bold fs-1'style={{ paddingLeft: '12px' }}>Please fill in all fields</p>
                    <div className="input-container container">
                      {/* Name */}
                      <div className="row mt-3">
                        <div className="col-12 p-0">
                          <InputTextField name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} error={errors.name} />
                        </div>
                      </div>

                      {/* Education + Degree */}
                      <div className="row mt-3">
                        <div className="col-6 ps-0 pe-2">
                          <InputTextField name="education" placeholder="Educational Level" value={formData.education} onChange={handleChange} error={errors.education} />
                        </div>
                        <div className="col-6 pe-0 ps-2">
                          <InputTextField name="degreeName" placeholder="Degree Name" value={formData.degreeName} onChange={handleChange} error={errors.degreeName} />
                        </div>
                      </div>

                      {/* Institution */}
                      <div className="row mt-3">
                        <div className="col-12 p-0">
                          <InputTextField name="institutionName" placeholder="Institution Name" value={formData.institutionName} onChange={handleChange} error={errors.institutionName} />
                        </div>
                      </div>

                      {/* City + State */}
                      <div className="row mt-3">
                        <div className="col-6 ps-0 pe-2">
                          <InputTextField name="city" placeholder="City" value={formData.city} onChange={handleChange} error={errors.city} />
                        </div>
                        <div className="col-6 pe-0 ps-2">
                          <InputTextField name="state" placeholder="State" value={formData.state} onChange={handleChange} error={errors.state} />
                        </div>
                      </div>

                      {/* Mobile + Email */}
                      <div className="row mt-3">
                        <div className="col-6 ps-0 pe-2">
                          <InputTextField name="mobile" placeholder="Mobile Number" value={formData.mobile} maxLength={10} onChange={handleChange} error={errors.mobile} />
                        </div>
                        <div className="col-6 pe-0 ps-2">
                          <InputTextField name="email" placeholder="Email ID" value={formData.email} onChange={handleChange} error={errors.email} />
                        </div>
                      </div>

                      {/* Description */}
                      <div className="row mt-3">
                        <div className="col-12 p-0">
                          <TextareaField name="description" placeholder="Enter Description" value={formData.description} onChange={handleChange} error={errors.description} />
                        </div>
                      </div>
                    </div>

                    {/* Submit */}
                    <div className='getintouch-btn-box d-flex justify-content-end align-items-center py-3 mt-3'>
                      <button type="submit" disabled={loading} className='btn-design bg-red border-0 d-flex justify-content-center align-items-center'>
                        <p className='mb-0 txt-white font-regular-four fs-6'>{loading ? 'Submitting...' : 'SUBMIT'}</p>
                        {!loading && <svg className='ms-1' width="16" height="16" fill='white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M4.38 12.19 8.57 8 4.38 3.81l1.53-1.52L11.62 8l-5.71 5.71-1.53-1.52z" /></svg>}
                      </button>
                    </div>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default GetInTouch;
