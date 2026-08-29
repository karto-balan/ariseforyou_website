 
// REACT IMPORT
import axios from 'axios';
 
// REACT INITIATIONS
let baseUrl = process.env.REACT_APP_API_URL || 'https://ariseforyou.com';
// let baseUrl = 'https://ariseforyou.com/';
let baseUrl2 = process.env.REACT_APP_API_URL;
 
// FUNCTIONS
async function userRegister(data) {
    console.log("url nnnn: ", baseUrl2);
   
    // let response = await axios.post(`https://devapi.ariseforyou.com/api/student/register`, data);
    // let response = await axios.post(`http://localhost:8000/api/student/register`, data);
    let response = await axios.post(`https://prodapi.ariseforyou.com/api/student/register`, data);
    return response.data;
}
 
async function userPayment(formData) {
      // let response = await axios.post(`https://devapi.ariseforyou.com/api/student/payment`, formData, {
        // let response = await axios.post(`http://localhost:8000/api/student/payment`, formData, {
        let response = await axios.post(`https://prodapi.ariseforyou.com/api/student/payment`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
    return response.data;
}
 
export default { userRegister, userPayment };