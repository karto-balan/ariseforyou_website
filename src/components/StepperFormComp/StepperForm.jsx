// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import axios from "axios";
// import { ToastContainer, toast } from "react-toastify";
// import Select from "react-select";
// import PayNowModal from "../popupmodels/PayNowModal";
// import PaymentUploadDocumentModal from "../popupmodels/PaymentUploadDocumentModal";
// import PaymentSuccessModal from "../popupmodels/PaymentSuccessModal";
// import PaymentFailureModal from "../popupmodels/PaymentFailureModal";
// import "react-toastify/dist/ReactToastify.css";
// import "../../assets/styles/StepperForm.css"; // Ensure this path is correct
// import leftside from '../../assets/images/ARISE WEBSITE_microsite-09.webp';
// import RegisterHeader from "../header/RegisterHeader";

// const baseUrl = "http://localhost:8000/api";
// // const baseUrl = "https://devapi.ariseforyou.com/api";
// // const baseUrl = "https://prodapi.ariseforyou.com/api"

// const StepperForm = () => {
//     const [step, setStep] = useState(0);
//     const [answers, setAnswers] = useState({
//         name: "",
//         phone: "",
//         email: "",
//         otp: "",
//         partnerCode: "",
//     });
//     const [otpSent, setOtpSent] = useState(false);
//     const [errors, setErrors] = useState({});
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [isSendingOtp, setIsSendingOtp] = useState(false); // New state for OTP sending loader
//     const [studentId, setStudentId] = useState(null);
//     const [activeModalQRCode, setActiveModalQRCode] = useState(false);
//     const [activeModalUploadDocument, setActiveModalUploadDocument] = useState(false);
//     const [activeModalSuccess, setActiveModalSuccess] = useState(false);
//     const [activeModalFailure, setActiveModalFailure] = useState(false);
//     const [otpAttempts, setOtpAttempts] = useState(0);
//     const maxOtpAttempts = 3;
//     const [resendTimer, setResendTimer] = useState(0);
//     const [resendAttempts, setResendAttempts] = useState(0);
//     const maxResendAttempts = 3;


//     const partnerOptions = [
//         { value: "Social media", label: "Social media" },
//         { value: "Search Engine", label: "Search Engine" },
//         { value: "A4UPEA", label: "A4UPEA" },
//         { value: "A4UETR", label: "A4UETR" },
//         { value: "A4UTPD", label: "A4UTPD" },
//         { value: "A4UTPO", label: "A4UTPO" },
//         { value: "A4UMSH", label: "A4UMSH" },
//         { value: "A4UICT", label: "A4UICT" },
//         { value: "A4UTCT", label: "A4UTCT" },
//         { value: "Others", label: "Others" },
//     ];

//     const steps = [
//         { question: "First things first. What do we call you?", guiding: "(Your name is how we'll personalize your journey!)", field: "name", type: "text", placeholder: "Enter your name", description: "Hello, Future Leader. Welcome to Arise." },
//         { question: "Where should we send details?", guiding: "(Your email address. We promise to keep it spam-free.)", field: "email", type: "email", placeholder: "Enter your email", description: "Hello, Future Leader. Welcome to Arise." },
//         { question: "What's the best number to reach you?", guiding: "(This is just for important updates and alerts.)", field: "phone", type: "tel", placeholder: "Enter your phone number", description: "Hello, Future Leader. Welcome to Arise." },
//         { question: "Who told you about us ?", guiding: "(Select partner code or where you saw this awesome program.)", field: "partnerCode", type: "select", placeholder: "Search and select Partner Code", description: "Hello, Future Leader. Welcome to Arise." },
//     ];

//     const handleChange = (field, value) => {
//         if (field === "phone") {
//             const sanitizedValue = value.replace(/[^0-9]/g, "").slice(0, 10);
//             setAnswers({ ...answers, [field]: sanitizedValue });
//         } else {
//             setAnswers({ ...answers, [field]: value });
//         }
//         setErrors({ ...errors, [field]: "" });
//     };

//     const handleSelectChange = (selectedOption, action) => {
//         const { name } = action;
//         const value = selectedOption ? selectedOption.value : "";
//         handleChange(name, value);
//     };

//     const handleSendOtp = async () => {
//         if (resendAttempts >= maxResendAttempts) {
//             toast.error("You have reached the maximum OTP resend limit. Please try again later.");
//             return;
//         }

//         if (!answers.email.trim()) {
//             setErrors({ ...errors, email: "Email is required" });
//             return;
//         }
//         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email)) {
//             setErrors({ ...errors, email: "Invalid email address" });
//             return;
//         }
//         if (!answers.name.trim()) {
//             setErrors({ ...errors, name: "Name is required" });
//             return;
//         }

//         try {
//             setIsSendingOtp(true); // Set loading state for OTP button
//             setIsSubmitting(true); // Keep existing submitting state for overall form
//             const { data } = await axios.post(`${baseUrl}/student/send-otp`, {
//                 name: answers.name,
//                 email: answers.email,
//             });

//             if (data.success) {
//                 toast.success("An OTP has been sent. Please check your inbox, and if you don’t see it, kindly look in your Spam or Junk folder as well.");
//                 setOtpSent(true);
//                 setAnswers({ ...answers, otp: "" }); // clear OTP input
//                 setResendTimer(30); // 30-second cooldown
//                 setResendAttempts(resendAttempts + 1); // count resend
//             } else {
//                 toast.error(data.message || "Failed to send OTP");
//             }
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Error sending OTP");
//         } finally {
//             setIsSendingOtp(false); // Reset loading state for OTP button
//             setIsSubmitting(false); // Reset existing submitting state
//         }
//     };


//     useEffect(() => {
//         let timer;
//         if (resendTimer > 0) {
//             timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
//         }
//         return () => clearTimeout(timer);
//     }, [resendTimer]);

//     const verifyOtp = async () => {
//         try {
//             setIsSubmitting(true);
//             const { data } = await axios.post(`${baseUrl}/student/verify_otp`, {
//                 email: answers.email,
//                 otp: answers.otp,
//             });
//             if (data.success) {
//                 return true;
//             } else {
//                 setOtpAttempts(otpAttempts + 1);
//                 setErrors({ ...errors, otp: data.message || "Invalid OTP" });
//                 if (otpAttempts + 1 >= maxOtpAttempts) {
//                     setOtpSent(false);
//                     toast.error("Too many OTP attempts. Please request a new OTP.");
//                 }
//                 return false;
//             }
//         } catch (err) {
//             setOtpAttempts(otpAttempts + 1);
//             setErrors({ ...errors, otp: err.response?.data?.message || "Error verifying OTP" });
//             if (otpAttempts + 1 >= maxOtpAttempts) {
//                 setOtpSent(false);
//                 toast.error("Too many OTP attempts. Please request a new OTP.");
//             }
//             return false;
//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     const validateStep = () => {
//         const currentStep = steps[step];
//         let newErrors = {};

//         if (currentStep.field === "name") {
//             if (!answers.name.trim()) newErrors.name = "Name is required";
//             else if (answers.name.trim().length < 2) newErrors.name = "Name must be at least 2 characters";
//         }

//         if (currentStep.field === "email") {
//             if (!answers.email.trim()) newErrors.email = "Email is required";
//             else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email)) newErrors.email = "Invalid email address";
//             else if (!otpSent && !isSendingOtp) return { showSendOtp: true }; // Only show send OTP if not already sent or sending
//             else if (otpSent && !answers.otp.trim()) newErrors.otp = "OTP is required";
//         }

//         if (currentStep.field === "phone") {
//             if (!answers.phone.trim()) newErrors.phone = "Phone number is required";
//             else if (!/^\d{10}$/.test(answers.phone)) newErrors.phone = "Phone number must be exactly 10 digits";
//         }

//         if (currentStep.field === "partnerCode" && !answers.partnerCode) {
//             newErrors.partnerCode = "Partner code is required";
//         }

//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const nextStep = async () => {
//         const validationResult = validateStep();
//         if (validationResult === false) return;
//         if (validationResult?.showSendOtp) return; // This case is handled by the Send OTP button directly

//         if (step === 1 && otpSent) {
//             const isOtpValid = await verifyOtp();
//             if (!isOtpValid) return;
//         }

//         if (step < steps.length - 1) setStep(step + 1);
//         else handleSubmit();
//     };

//     const handleSubmit = async () => {
//         setIsSubmitting(true);
//         try {
//             const { data } = await axios.post(`${baseUrl}/student/register`, {
//                 name: answers.name,
//                 phone_number: answers.phone,
//                 email: answers.email,
//                 partner_code: answers.partnerCode,
//                 otp_code: answers.otp,
//             });

//             if (data.success) {
//                 setStudentId(data.result?.student_id);
//                 localStorage.setItem("registerId", data.result?.student_id);
//                 setActiveModalQRCode(true);
//             } else {
//                 toast.error(data.message || "Registration failed. Try again.");
//             }
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Error submitting registration");
//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     const handleQRCodeSubmit = () => {
//         setActiveModalQRCode(false);
//         setActiveModalUploadDocument(true);
//     };

//     const handleUploadDocumentSubmit = async (file) => {
//         const payloadData = {
//             id: localStorage.getItem("registerId"),
//             payment_status: "success",
//             amount: 2990,
//             payment_screenshot: file,
//         };

//         try {
//             const response = await axios.post(`${baseUrl}/payment`, payloadData, {
//                 headers: { "Content-Type": "multipart/form-data" },
//             });

//             if (response.data.success) {
//                 setActiveModalUploadDocument(false);
//                 setActiveModalSuccess(true);
//                 localStorage.removeItem("registerId");
//                 toast.success("Payment Screenshot Uploaded successfully!");
//             } else {
//                 setActiveModalUploadDocument(false);
//                 setActiveModalFailure(true);
//                 toast.error(response.data?.error || "Failed to upload the Payment Screenshot!");
//             }
//         } catch (error) {
//             console.error("Error Upload Payment:", error);
//             setActiveModalUploadDocument(false);
//             setActiveModalFailure(true);
//             toast.error("Maximum 5 MB allowed. Failed to upload Payment Screenshot!");
//         }
//     };

//     const handleSuccessSubmit = () => setActiveModalSuccess(false);
//     const handleFailureSubmit = () => {
//         setActiveModalFailure(false);
//         setActiveModalUploadDocument(true);
//     };

//     const prevStep = () => {
//         if (step === 1 && otpSent) {
//             setOtpSent(false);
//             setOtpAttempts(0);
//             setResendAttempts(0); 
//             setResendTimer(0);   
//         }
//         if (step > 0) setStep(step - 1);
//     };

//     const renderInput = () => {
//         const currentStep = steps[step];

//         if (currentStep.type === "select") {
//             return (
//                 <div className="form-field-wrapper">
//                     <Select
//                         id={currentStep.field}
//                         name={currentStep.field}
//                         options={partnerOptions}
//                         value={partnerOptions.find((option) => option.value === answers[currentStep.field])}
//                         onChange={(selectedOption) => handleSelectChange(selectedOption, { name: currentStep.field })}
//                         placeholder={currentStep.placeholder}
//                         isClearable
//                         isSearchable
//                         className={`custom-dropdown-container ${errors[currentStep.field] ? "input-error" : ""}`}
//                     />
//                     {errors[currentStep.field] && <p className="error-text">{errors[currentStep.field]}</p>}
//                 </div>
//             );
//         }

//         return (
//             <div className="form-field-wrapper">
//                 <input
//                     autoFocus
//                     type={currentStep.type}
//                     placeholder={currentStep.placeholder}
//                     className={`form-input ${errors[currentStep.field] ? "input-error" : ""}`}
//                     value={answers[currentStep.field]}
//                     onChange={(e) => handleChange(currentStep.field, e.target.value)}
//                 />
//                 {errors[currentStep.field] && <p className="error-text">{errors[currentStep.field]}</p>}

//                 {step === 1 && otpSent && (
//                     <div className="otp-input-wrapper">
//                         <input
//                             type="text"
//                             placeholder="Enter OTP"
//                             className={`form-input otp-input mt-2 ${errors.otp ? "input-error" : ""}`}
//                             value={answers.otp}
//                             onChange={(e) => handleChange("otp", e.target.value)}
//                             maxLength="6"
//                         />
//                         {errors.otp && <p className="error-text">{errors.otp}</p>}
//                         {otpAttempts >= maxOtpAttempts && (
//                             <p className="error-text">Please request a new OTP.</p>
//                         )}

//                         {/* Resend OTP */}
//                         <button
//                             type="button"
//                             className="resend-otp-button"
//                             onClick={handleSendOtp}
//                             disabled={resendTimer > 0 || isSendingOtp || resendAttempts >= maxResendAttempts}
//                         >
//                             {isSendingOtp ? (
//                                 <>
//                                     Sending OTP
//                                     <span className="loader"></span>
//                                 </>
//                             ) : resendTimer > 0
//                                 ? `Resend OTP in ${resendTimer}s`
//                                 : resendAttempts >= maxResendAttempts
//                                     ? "Resend Limit Reached"
//                                     : "Resend OTP"}
//                         </button>
//                     </div>
//                 )}
//             </div>
//         );
//     };

//     return (
//         <>
//             <RegisterHeader />
//             <div className="stepper-container">
//                 <ToastContainer />
//                 <div className="stepper-layout">
//                     {/* Left side image */}
//                     <div className="stepper-image-side">
//                         <img
//                             src={leftside}
//                             alt="Registration"
//                             className="stepper-side-image"
//                         />
//                     </div>

//                     {/* Right side form */}
//                     <div className="stepper-form-side">
//                         <div className="welcome-wrapper">
//                             <h2 className="welcome-text-stepper ">{steps[step].description}</h2>
//                         </div>
//                         <div className="stepper-form-card">
//                             <div className="stepper-progress-bar">
//                                 {steps.map((_, i) => (
//                                     <div key={i} className={`stepper-progress-segment ${i <= step ? "stepper-progress-active" : ""}`}></div>
//                                 ))}
//                             </div>

//                             <AnimatePresence mode="wait">
//                                 <motion.div
//                                     key={step}
//                                     initial={{ opacity: 0, x: 50 }}
//                                     animate={{ opacity: 1, x: 0 }}
//                                     exit={{ opacity: 0, x: -50 }}
//                                     transition={{ duration: 0.4 }}
//                                     className="stepper-content"
//                                 >
//                                     <h2 className="stepper-question">{steps[step].question}</h2>
//                                     <h5 className="stepper-guiding">{steps[step].guiding}</h5>
//                                     {renderInput()}
//                                 </motion.div>
//                             </AnimatePresence>

//                             <div className="stepper-navigation">
//                                 {step > 0 ? (
//                                     <button onClick={prevStep} className="stepper-button back-button">
//                                         Back
//                                     </button>
//                                 ) : (
//                                     <div className="placeholder-button"></div>
//                                 )}
//                                 {step === 1 && !otpSent ? (
//                                     <button
//                                         onClick={handleSendOtp}
//                                         className="stepper-button next-button"
//                                         disabled={isSendingOtp || isSubmitting} // Disable if sending or submitting
//                                     >
//                                         {isSendingOtp ? (
//                                             <>
//                                                 Sending OTP
//                                                 <span className="loader"></span>
//                                             </>
//                                         ) : (
//                                             "Send OTP"
//                                         )}
//                                     </button>
//                                 ) : (
//                                     <button
//                                         onClick={nextStep}
//                                         className="stepper-button next-button"
//                                         disabled={isSubmitting || (step === 1 && otpAttempts >= maxOtpAttempts)}
//                                     >
//                                         {step < steps.length - 1 ? "Next" : "Proceed to payment"}
//                                     </button>
//                                 )}
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Popups */}
//                 {activeModalQRCode && (
//                     <PayNowModal
//                         id="modal-qrcode"
//                         show={activeModalQRCode}
//                         studentId={studentId}
//                         onClose={() => setActiveModalQRCode(false)}
//                         onSubmit={handleQRCodeSubmit}
//                     />
//                 )}
//                 {activeModalUploadDocument && (
//                     <PaymentUploadDocumentModal
//                         id="modal-upload"
//                         show={activeModalUploadDocument}
//                         onClose={() => setActiveModalUploadDocument(false)}
//                         onSubmit={handleUploadDocumentSubmit}
//                     />
//                 )}
//                 {activeModalSuccess && (
//                     <PaymentSuccessModal
//                         id="modal-success"
//                         show={activeModalSuccess}
//                         onClose={() => setActiveModalSuccess(false)}
//                         onSubmit={handleSuccessSubmit}
//                     />
//                 )}
//                 {activeModalFailure && (
//                     <PaymentFailureModal
//                         id="modal-failure"
//                         show={activeModalFailure}
//                         onClose={() => setActiveModalFailure(false)}
//                         onSubmit={handleFailureSubmit}
//                     />
//                 )}
//             </div>
//         </>
//     );
// };

// export default StepperForm;




import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import Select from "react-select";
import PayNowModal from "../popupmodels/PayNowModal";
import PaymentUploadDocumentModal from "../popupmodels/PaymentUploadDocumentModal";
import PaymentSuccessModal from "../popupmodels/PaymentSuccessModal";
import PaymentFailureModal from "../popupmodels/PaymentFailureModal";
import "react-toastify/dist/ReactToastify.css";
import "../../assets/styles/StepperForm.css"; // Ensure this path is correct
import leftside from '../../assets/images/ARISE WEBSITE_microsite-09.webp';
import RegisterHeader from "../header/RegisterHeader";
import email from '../../assets/images/emailid.gif'
import phonenumber from '../../assets/images/phonenumber.gif'
import name from '../../assets/images/Name.gif'
import partnercode from '../../assets/images/partnerlist.gif'

//  const baseUrl = "http://localhost:8000/api";
// const baseUrl = "https://devapi.ariseforyou.com/api";
 const baseUrl = "https://prodapi.ariseforyou.com/api"

const StepperForm = () => {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState({
        name: "",
        phone: "",
        email: "",
        partnerCode: "Social media",
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [studentId, setStudentId] = useState(null);
    const [activeModalQRCode, setActiveModalQRCode] = useState(false);
    const [activeModalUploadDocument, setActiveModalUploadDocument] = useState(false);
    const [activeModalSuccess, setActiveModalSuccess] = useState(false);
    const [activeModalFailure, setActiveModalFailure] = useState(false);

    const stepGifs = [name, email, phonenumber, partnercode];

    const partnerOptions = [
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

    const steps = [
        { question: "First things first. What do we call you?", guiding: "(Your name is how we'll personalize your journey!)", field: "name", type: "text", placeholder: "Enter your name", description: "Hello, Future Leader. Welcome to ARISE FOR YOU™" },
        { question: "Where should we send details?", guiding: "(Enter your correct email address. We'll use it for all official communication. We promise not to spam.)", field: "email", type: "email", placeholder: "Enter your email", description: "Hello, Future Leader. Welcome to ARISE FOR YOU™" },
        { question: "What's the best number to reach you?", guiding: "(This is just for important updates and alerts.)", field: "phone", type: "tel", placeholder: "Enter your phone number", description: "Hello, Future Leader. Welcome to ARISE FOR YOU™" },
        { question: "Who told you about us ?", guiding: "(Select partner code or where you saw this awesome program.)", field: "partnerCode", type: "select", placeholder: "Search and select Partner Code", description: "Hello, Future Leader. Welcome to ARISE FOR YOU™" },
    ];

    const handleChange = (field, value) => {
        if (field === "phone") {
            const sanitizedValue = value.replace(/[^0-9]/g, "").slice(0, 10);
            setAnswers({ ...answers, [field]: sanitizedValue });
        } else {
            setAnswers({ ...answers, [field]: value });
        }
        setErrors({ ...errors, [field]: "" });
    };

    const handleSelectChange = (selectedOption, action) => {
        const { name } = action;
        const value = selectedOption ? selectedOption.value : "";
        handleChange(name, value);
    };

    const validateStep = () => {
        const currentStep = steps[step];
        let newErrors = {};

        if (currentStep.field === "name") {
            if (!answers.name.trim()) newErrors.name = "Name is required";
            else if (answers.name.trim().length < 2) newErrors.name = "Name must be at least 2 characters";
        }

        if (currentStep.field === "email") {
            if (!answers.email.trim()) newErrors.email = "Email is required";
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email)) newErrors.email = "Invalid email address";
        }

        if (currentStep.field === "phone") {
            if (!answers.phone.trim()) newErrors.phone = "Phone number is required";
            else if (!/^\d{10}$/.test(answers.phone)) newErrors.phone = "Phone number must be exactly 10 digits";
        }

        if (currentStep.field === "partnerCode" && !answers.partnerCode) {
            newErrors.partnerCode = "Partner code is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const nextStep = async () => {
        const isValid = validateStep();
        if (!isValid) return;

        if (step < steps.length - 1) setStep(step + 1);
        else handleSubmit();
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            const { data } = await axios.post(`${baseUrl}/student/register`, {
                name: answers.name,
                phone_number: answers.phone,
                email: answers.email,
                partner_code: answers.partnerCode,
            });

            if (data.success) {
                setStudentId(data.result?.student_id);
                localStorage.setItem("registerId", data.result?.student_id);
                setActiveModalQRCode(true);
            } else {
                toast.error(data.message || "Registration failed. Try again.");
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Error submitting registration");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleQRCodeSubmit = () => {
        setActiveModalQRCode(false);
        setActiveModalUploadDocument(true);
    };

    const handleUploadDocumentSubmit = async (file) => {
        const payloadData = {
            id: localStorage.getItem("registerId"),
            payment_status: "success",
            amount: 2990,
            payment_screenshot: file,
        };

        try {
            const response = await axios.post(`${baseUrl}/payment`, payloadData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (response.data.success) {
                setActiveModalUploadDocument(false);
                setActiveModalSuccess(true);
                localStorage.removeItem("registerId");
                toast.success("Payment Screenshot Uploaded successfully!");
            } else {
                setActiveModalUploadDocument(false);
                setActiveModalFailure(true);
                toast.error(response.data?.error || "Failed to upload the Payment Screenshot!");
            }
        } catch (error) {
            console.error("Error Upload Payment:", error);
            setActiveModalUploadDocument(false);
            setActiveModalFailure(true);
            toast.error("Maximum 5 MB allowed. Failed to upload Payment Screenshot!");
        }
    };

    const handleSuccessSubmit = () => setActiveModalSuccess(false);
    const handleFailureSubmit = () => {
        setActiveModalFailure(false);
        setActiveModalUploadDocument(true);
    };

    const prevStep = () => {
        if (step > 0) setStep(step - 1);
    };

    const renderInput = () => {
        const currentStep = steps[step];

        if (currentStep.type === "select") {
            return (
                <div className="form-field-wrapper">
                    <Select
                        id={currentStep.field}
                        name={currentStep.field}
                        options={partnerOptions}
                        value={partnerOptions.find((option) => option.value === answers[currentStep.field])}
                        onChange={(selectedOption) => handleSelectChange(selectedOption, { name: currentStep.field })}
                        placeholder={currentStep.placeholder}
                        isClearable
                        isSearchable
                        className={`custom-dropdown-container ${errors[currentStep.field] ? "input-error" : ""}`}
                    />

                    {errors[currentStep.field] && <p className="error-text">{errors[currentStep.field]}</p>}
                </div>
            );
        }

        return (
            <div className="form-field-wrapper">
                <input
                    autoFocus
                    type={currentStep.type}
                    placeholder={currentStep.placeholder}
                    className={`form-input ${errors[currentStep.field] ? "input-error" : ""}`}
                    value={answers[currentStep.field]}
                    onChange={(e) => handleChange(currentStep.field, e.target.value)}
                />
                {errors[currentStep.field] && <p className="error-text">{errors[currentStep.field]}</p>}
            </div>
        );
    };

    return (
        <>
            <RegisterHeader />
            <div className="stepper-container">
                <ToastContainer />
                <div className="stepper-layout">
                    {/* Left side image */}
                    {/* <div className="stepper-image-side">
                        <img
                            src={leftside}
                            alt="Registration"
                            className="stepper-side-image"
                        />
                    </div> */}
                    {/* Left side image - dynamic per step */}
                    <div className="stepper-image-side">
                        <img
                            src={stepGifs[step]}
                            alt={`Step ${step + 1}`}
                            className="stepper-side-image"
                        />
                    </div>


                    {/* Right side form */}
                    <div className="stepper-form-side">
                        <div className="welcome-wrapper">
                            <h2 className="welcome-text-stepper ">{steps[step].description}</h2>
                        </div>
                        <div className="stepper-form-card">
                            <div className="stepper-progress-bar">
                                {steps.map((_, i) => (
                                    <div key={i} className={`stepper-progress-segment ${i <= step ? "stepper-progress-active" : ""}`}></div>
                                ))}
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -50 }}
                                    transition={{ duration: 0.4 }}
                                    className="stepper-content"
                                >
                                    <h2 className="stepper-question">{steps[step].question}</h2>
                                    <h5 className="stepper-guiding">{steps[step].guiding}</h5>
                                    {renderInput()}
                                </motion.div>
                            </AnimatePresence>

                            {/* <div className="stepper-navigation">
                                {step > 0 ? (
                                    <button onClick={prevStep} className="stepper-button back-button">
                                        Back
                                    </button>
                                ) : (
                                    <div className="placeholder-button"></div>
                                )}
                                <button
                                    onClick={nextStep}
                                    className="stepper-button next-button"
                                    disabled={isSubmitting}
                                >
                                    {step < steps.length - 1 ? "Next" : "Proceed to payment"}
                                </button>
                            </div> */}

                            <div className="stepper-navigation">
    {step > 0 ? (
        <button onClick={prevStep} className="stepper-button back-button">
            Back
        </button>
    ) : (
        <div className="placeholder-button"></div>
    )}

    <button
        onClick={nextStep}
        className="stepper-button next-button"
        disabled={isSubmitting}
    >
        {step < steps.length - 1 ? "Next" : "Proceed to payment"}
    </button>
</div>

{/* ✔ Payment info message BELOW the button */}
{step === steps.length - 1 && (
    <p
        style={{
            marginTop: "14px",
            fontSize: "14px",
            color: "#555",
            lineHeight: "20px",
            textAlign: "center",
            padding: "0 10px",
        }}
    >
         <span style={{ color: "red", marginRight: "4px" }}>*</span>
        You will be directed to an external payment gateway now. After completing
        payment, please don’t close the browser till you complete the registration.
    </p>
)}

                            
                        </div>
                    </div>
                </div>

                {/* Popups */}
                {activeModalQRCode && (
                    <PayNowModal
                        id="modal-qrcode"
                        show={activeModalQRCode}
                        studentId={studentId}
                        onClose={() => setActiveModalQRCode(false)}
                        onSubmit={handleQRCodeSubmit}
                    />
                )}
                {activeModalUploadDocument && (
                    <PaymentUploadDocumentModal
                        id="modal-upload"
                        show={activeModalUploadDocument}
                        onClose={() => setActiveModalUploadDocument(false)}
                        onSubmit={handleUploadDocumentSubmit}
                    />
                )}
                {activeModalSuccess && (
                    <PaymentSuccessModal
                        id="modal-success"
                        show={activeModalSuccess}
                        onClose={() => setActiveModalSuccess(false)}
                        onSubmit={handleSuccessSubmit}
                    />
                )}
                {activeModalFailure && (
                    <PaymentFailureModal
                        id="modal-failure"
                        show={activeModalFailure}
                        onClose={() => setActiveModalFailure(false)}
                        onSubmit={handleFailureSubmit}
                    />
                )}
            </div>
        </>
    );
};

export default StepperForm;