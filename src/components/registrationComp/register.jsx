import React, { useEffect, useState, useMemo } from 'react';
import { BsArrowLeft, BsInfoCircle } from 'react-icons/bs';
import { AiOutlineUpload } from 'react-icons/ai';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
import '../../assets/styles/register.css';
import RegisterHeader from '.././header/RegisterHeader'
import PaymentQRCodeModal from '../../components/popupmodels/PaymentQRCodeModal';
import PaymentUploadDocumentModal from '../../components/popupmodels/PaymentUploadDocumentModal';
import PaymentSuccessModal from '../../components/popupmodels/PaymentSuccessModal';
import PaymentFailureModal from '../../components/popupmodels/PaymentFailureModal';
import RegisterService from '../popupmodels/RegisterService';
import { useNavigate } from 'react-router-dom';
import PayNowModal from '../popupmodels/PayNowModal';
import Select from 'react-select'; // Add this import


const MAX_FILE_SIZE_MB = 5;

// const baseUrl = "http://localhost:8000/api"
// const baseUrl = "https://devapi.ariseforyou.com/api";
// const baseUrl = "https://api.ariseforyou.com/api"



  const baseUrl = "https://prodapi.ariseforyou.com/api" 

const RegistrationForm = () => {

  const [activeModalQRCode, setActiveModalQRCode] = useState(false);
  const [activeModalUploadDocument, setActiveModalUploadDocument] = useState(false);
  const [activeModalSuccess, setActiveModalSuccess] = useState(false);
  const [activeModalFailure, setActiveModalFailure] = useState(false);
  const [states, setStates] = useState([]);
  const [institutes, setInstitutes] = useState([]);
  const [studentId, setStudentId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false); // Track submission state
  const [isFormValid, setIsFormValid] = useState(false); // Track form validity
  const [isFormTouched, setIsFormTouched] = useState(false);


  const [formData, setFormData] = useState({
    name: '',
    institution: '',
    department: '',
    phone: '',
    year: '',
    registerNumber: '',
    email: '',
    otp: '',
    password: '',
    partnerCode: "",
    state: "",
    collegeIdCard: null,
  });
  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const navigate = useNavigate();

  const partnerCodeOptions = [
    { value: "Social media", label: "Social media" },
    { value: "Search Engine", label: "Search Engine" },
    { value: "A4UPEA", label: "A4UPEA" },
    { value: "A4UETR", label: "A4UETR" },
    { value: "A4UTPD", label: "A4UTPD" },
    { value: "A4UTPO", label: "A4UTPO" },
    { value: "A4UMSH", label: "A4UMSH" },
    { value: "A4UICT", label: "A4UICT" },
    { value: "A4UTCT", label: "A4UTCT" },
    { value: "Others", label: "Others" },
  ];


  const basicDetailsFields = [
    { id: 'name', label: 'Name', required: true, placeholder: 'Name' },
    { id: 'institution', label: 'Institution', required: true, placeholder: 'Institution' },
    { id: 'phone', label: 'Phone Number', required: false, placeholder: 'Enter your Phone Number' },
    { id: 'department', label: 'Department', required: true, placeholder: 'Department' },
    { id: 'registerNumber', label: 'Student Register Number', required: true, placeholder: "Enter Student's Registration Number" },
    { id: 'year', label: 'Year of Study', required: true, placeholder: 'Enter Year' },
    { id: 'partnerCode', label: 'Partner code', required: true, placeholder: 'Search and select Partner Code' },
    { id: 'state', label: 'State', required: true, placeholder: 'Select State' },
  ];

  const FormLabel = ({ children, required = false, htmlFor }) => (
    <label htmlFor={htmlFor} className="form-label fw-bold">
      {children}
      {required && <span className="text-danger"> *</span>}
    </label>
  );




  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setIsFormTouched(true);
    if (name === 'phone') {
      const cleanedValue = value.replace(/\D/g, '');
      setFormData((prev) => ({ ...prev, [name]: cleanedValue }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const ALLOWED_FILE_TYPES = ["image/jpeg", "image/jpg", "image/png"];

  const handleFileChange = (e) => {
    setIsFormTouched(true);
    const file = e.target.files[0];

    if (file) {
      // ✅ Check file type
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          collegeIdCard: "Only JPG, JPEG, PNG files are allowed",
        }));
        setFormData((prev) => ({ ...prev, collegeIdCard: null }));
        setFileName("");
        return;
      }

      // ✅ Check file size
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          collegeIdCard: `File must be ≤ ${MAX_FILE_SIZE_MB}MB`,
        }));
        setFormData((prev) => ({ ...prev, collegeIdCard: null }));
        setFileName("");
        return;
      }

      // ✅ If valid
      setFormData((prev) => ({ ...prev, collegeIdCard: file }));
      setErrors((prev) => ({ ...prev, collegeIdCard: "" }));
      setFileName(file.name);
    }
  };


  const validate = () => {
    const newErrors = {};
    const requiredFields = [
      'name', 'institution', 'department', 'year', 'registerNumber', "state",
      'email', 'otp', 'password', 'collegeIdCard','partnerCode'
    ];
    requiredFields.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = 'This field is required';
      }
    });
    if (formData.phone && formData.phone.length !== 10) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }
    if (formData.collegeIdCard && formData.collegeIdCard.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      newErrors.collegeIdCard = `File must be ≤ ${MAX_FILE_SIZE_MB}MB`;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  // Validate form on every change
  useEffect(() => {
    if (isFormTouched || isSubmitting) {
      const newErrors = validate();
      setErrors(newErrors);
      setIsFormValid(Object.keys(newErrors).length === 0);
    }
  }, [formData, isFormTouched, isSubmitting]);


  useEffect(() => {
    const fetchStates = async () => {
      try {
        const { data } = await axios.get(`${baseUrl}/state`);
        if (data.success && Array.isArray(data.result)) {
          setStates(data.result);
        }
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };

    fetchStates();
  }, []);

  useEffect(() => {
    const fetchInstitutes = async () => {
      try {
        const { data } = await axios.get(`${baseUrl}/institutes`);
        if (data.success && Array.isArray(data.result)) {
          setInstitutes(data.result);
        }
      } catch (error) {
        console.error("Error fetching institutes:", error);
      }
    };

    fetchInstitutes();
  }, []);



  const handleSendOtp = async () => {
    setIsFormTouched(true);
    if (!formData.email || !formData.name) {
      toast.error('Enter Name and Email to Receive OTP');
      return;
    }
    try {
      // const { data } = await axios.post('https://api.ariseforyou.com/api/student/send-otp', {
      const { data } = await axios.post(`${baseUrl}/student/send-otp`, {
        name: formData.name,
        email: formData.email
      });
      if (data.success) {
        toast.success('OTP sent to your email');
        setOtpSent(true);
      } else {
        toast.error(data.message || 'Failed to send OTP');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error sending OTP');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsFormTouched(true);
    if (!validate()) {
      toast.error('Please Enter all Mandatory Fields');
      return;
    }
    setIsSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', formData.name);
      fd.append('institution', formData.institution);
      fd.append('department', formData.department);
      fd.append('phone_number', formData.phone);
      fd.append('year_of_study', formData.year);
      fd.append('student_register_number', formData.registerNumber);
      fd.append('email', formData.email);
      fd.append('otp_code', formData.otp);
      fd.append('password', formData.password);
      fd.append('student_college_id_doc', formData.collegeIdCard);
      fd.append('partner_code', formData.partnerCode);
      fd.append('state', formData.state);

      //  const { data } = await axios.post('https://api.ariseforyou.com/api/student/register',
      const { data } = await axios.post(`${baseUrl}/student/register`,
        fd,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      if (data.success) {
        // toast.success('Registration successful');
        // console.log('Registered student:', data.result);

        setStudentId(data.result?.student_id); // store in state
        localStorage.setItem("registerId", data.result?.student_id); // store ID for payment
        //   //  After successful registration → open QR Code modal
        setActiveModalQRCode(true);
      } else {
        toast.error(data.message || 'Registration failed. Try after sometime.');
        setIsSubmitting(false);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error submitting registration');
      setIsSubmitting(false);

    }
  };


  // STEP 1: QR Code modal
  const handleQRCodeSubmit = () => {
    setActiveModalQRCode(false);
    setActiveModalUploadDocument(true); // go to upload doc
  };

  // STEP 2: Upload document
  const handleUploadDocumentSubmit = async (file) => {

    console.log("kkk", file)
    const payloadData = {
      id: localStorage.getItem("registerId"),
      payment_status: "success",
      amount: 2990,
      payment_screenshot: file
    };


    try {
      const response = await RegisterService.userPayment(payloadData);

      if (response.success) {
        setActiveModalUploadDocument(false);
        setActiveModalSuccess(true); // go to success modal
        localStorage.removeItem("registerId");
        toast.success("Payment Screenshot Uploaded successfully!");
      } else {
        setActiveModalUploadDocument(false);
        setActiveModalFailure(true); // go to failure modal
        toast.error(response?.error || "Failed to upload the Payment Screenshot!");
      }
    } catch (error) {
      console.error('Error Upload Payment:', error);
      setActiveModalUploadDocument(false);
      setActiveModalFailure(true);
      toast.error("Maximum 5 MB Allowed and Failed to upload the Payment Screenshot!");
    }
  };

  // Add this new function inside your component

  const handleSelectChange = (selectedOption, action) => {
    const { name } = action;
    const value = selectedOption ? selectedOption.value : '';
    setIsFormTouched(true);
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };



  // STEP 3: Payment success
  const handleSuccessSubmit = () => {
    setActiveModalSuccess(false);
    // navigate('/home'); // Or whatever final action
  };

  // STEP 4: Payment failure
  const handleFailureSubmit = () => {
    setActiveModalFailure(false);
    setActiveModalUploadDocument(true); // retry upload
  };

  // Add this code inside your component, before the return statement

  const institutionOptions = useMemo(() =>
    institutes.map(inst => ({
      value: inst.institution_name,
      label: inst.institution_name,
    })),
    [institutes]
  );

  const stateOptions = useMemo(() =>
    states.map(st => ({
      value: st.state_name,
      label: st.state_name,
    })),
    [states]
  );

  return (
    <>
      <RegisterHeader />

      <div className="d-flex align-items-center gap-3 m-4">
        <button
          onClick={() => navigate("/")}
          className="btn rounded-circle p-2 lh-1"
          style={{ background: "#F4F4F4" }}
        >
          <BsArrowLeft size={20} />
        </button>
        <h1 className="h4 mb-0 fw-semibold">Registration Details</h1>
      </div>

      <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
        <ToastContainer />
        {/* Full Border Wrapper */}
        <div className="p-4 p-md-5 rounded-3 w-100 border" style={{ background: "#fff" }}>


          <form onSubmit={handleSubmit}>
            {/* Basic Details */}
            <div className="mb-4">
              <div className="d-flex align-items-center mb-3">
                <h2 className="h5 fw-bold mb-0 me-3">Basic Details</h2>
                <div className="flex-grow-1">
                  <hr className="mt-0 mb-0" />
                </div>
              </div>
              <div className="row g-4">
                {basicDetailsFields.map(({ id, label, required, placeholder }) => (
                  <div className="col-md-6" key={id}>
                    <FormLabel htmlFor={id} required={required}>
                      {label}
                    </FormLabel>
                    {id === "partnerCode" ? (
                      <Select
                        id="partnerCode"
                        name="partnerCode"
                        options={partnerCodeOptions}
                        value={partnerCodeOptions.find(option => option.value === formData.partnerCode)}
                        onChange={(selectedOption) =>
                          handleSelectChange(selectedOption, { name: "partnerCode" })
                        }
                        placeholder="Search and select Partner Code"
                        isClearable
                        isSearchable
                      />
                    ) : id === "institution" ? (
                    <Select
                      id="institution"
                      name="institution"
                      options={institutionOptions}
                      value={institutionOptions.find(option => option.value === formData.institution)}
                      onChange={handleSelectChange}
                      placeholder="Search and select Institution"
                      isClearable
                    />
                    ) : id === "state" ? (
                    <Select
                      id="state"
                      name="state"
                      options={stateOptions}
                      value={stateOptions.find(option => option.value === formData.state)}
                      onChange={handleSelectChange}
                      placeholder="Search and select State"
                      isClearable
                    />
                    ) : id === "year" ? (
                    <select
                      id="year"
                      name="year"
                      value={formData.year}
                      onChange={handleInputChange}
                      className="form-control"
                    >
                      <option value="">Select Year</option>
                      <option value="1">1st year </option>
                      <option value="2">2nd year</option>
                      <option value="3">3rd year</option>
                      <option value="4">4th year</option>
                      <option value="5">5th year</option>
                    </select>
                    ) : (
                    <input
                      type="text"
                      id={id}
                      name={id}
                      value={formData[id]}
                      placeholder={placeholder}
                      onChange={handleInputChange}
                      className="form-control"
                      maxLength={id === "phone" ? 10 : undefined}
                    />
                    )}

                    {errors[id] && (
                      <div className="text-danger small mt-1">{errors[id]}</div>
                    )}
                  </div>
                ))}

                <div className="col-md-6">
                  <div className="d-flex align-items-center gap-1">
                    <FormLabel htmlFor="file-upload" required>
                      Student College ID Document
                    </FormLabel>
                    <BsInfoCircle
                      className="text-muted"
                      title="Allowed format: png, jpeg, jpg,(Less than 5mb)"
                    />
                  </div>
                  <label
                    htmlFor="file-upload"
                    className="form-control d-flex align-items-center justify-content-center gap-2 text-muted"
                    style={{ cursor: "pointer" }}
                  >
                    <AiOutlineUpload />
                    <span>{fileName || "Upload Student's College ID Card"}</span>
                  </label>
                  <input
                    id="file-upload"
                    name="collegeIdCard"
                    type="file"
                    accept=".jpg,.jpeg,.png"
                    className="d-none"
                    onChange={handleFileChange}
                  />
                  {errors.collegeIdCard && (
                    <div className="text-danger small mt-1">
                      {errors.collegeIdCard}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sign in Details */}
            <div className="mt-5">
              <div className="d-flex align-items-center mb-3 mt-5">
                <h2 className="h5 fw-bold mb-0 me-3">Sign in Details</h2>
                <div className="flex-grow-1">
                  <hr className="mt-0 mb-0" />
                </div>
              </div>
              <div className="row g-4">
                {[
                  ["email", "Email", "email", "Enter your email id"],
                  ["otp", "OTP Verification", "text", "Enter OTP"],
                  ["password", "Password", "password", "Enter a password"],
                ].map(([field, label, type, placeholder]) => (
                  <div className="col-12" key={field}>
                    <FormLabel htmlFor={field} required>
                      {label}
                    </FormLabel>
                    {field === "email" ? (
                      <div className="d-flex align-items-center gap-3 w-50">
                        <input
                          type={type}
                          id={field}
                          name={field}
                          value={formData[field]}
                          placeholder={placeholder}
                          onChange={handleInputChange}
                          className="form-control"
                        />
                        <button
                          type="button"
                          onClick={handleSendOtp}
                          className="btn btn-outline-custom"
                          style={{ minWidth: "120px" }}
                        >
                          Send OTP
                        </button>
                      </div>
                    ) : (
                      <input
                        type={type}
                        id={field}
                        name={field}
                        placeholder={placeholder}
                        value={formData[field]}
                        onChange={handleInputChange}
                        className="form-control w-50"
                      />
                    )}
                    {errors[field] && (
                      <div className="text-danger small mt-1">{errors[field]}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="d-flex justify-content-end mt-5">

              <button
                type="submit"
                className="btn btn-custom px-5"
                disabled={isSubmitting || !isFormValid}
              >
                Next
              </button>
            </div>
          </form>
        </div>
      </div>


      <>
        {/* {activeModalQRCode && (
          <PaymentQRCodeModal
            id="modal-qrcode"
            show={activeModalQRCode}
          studentId={studentId} 
            onClose={() => setActiveModalQRCode(false)}
            onSubmit={() => handleQRCodeSubmit()}
          />
        )} */}

        {activeModalQRCode && (
          <PayNowModal
            id="modal-qrcode"
            show={activeModalQRCode}
            studentId={studentId}
            onClose={() => setActiveModalQRCode(false)}
            onSubmit={() => handleQRCodeSubmit()}
          />
        )}
        {activeModalUploadDocument && (
          <PaymentUploadDocumentModal
            id="modal-upload"
            show={true}
            onClose={() => setActiveModalUploadDocument(false)}
            onSubmit={(data) => handleUploadDocumentSubmit(data)}
          />
        )}
        {activeModalSuccess && (
          <PaymentSuccessModal
            id="modal-success"
            show={true}
            onClose={() => setActiveModalSuccess(false)}
            onSubmit={() => handleSuccessSubmit()}
          />
        )}
        {activeModalFailure && (
          <PaymentFailureModal
            id="modal-failure"
            show={true}
            onClose={() => setActiveModalFailure(false)}
            onSubmit={() => handleFailureSubmit()}
          />
        )}
      </>

    </>
  );
};

export default RegistrationForm;













