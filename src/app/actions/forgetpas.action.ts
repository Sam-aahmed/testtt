import axios from "axios";



async function getForgetPass({email} : {email : string}){
    try {
  const response =   await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords` , {email});
  return {
    data : response?.data.data,
    status: response.status,
    message: response?.data.message
  }
  console.log(response);
    } catch (error : unknown) {
        if(axios.isAxiosError(error)){
            return {
    data : [],
    status: error.response?.status,
    message: error?.response?.data.message || 'An Error Ocuured'
  }
        }
        
    }
}
export{
    getForgetPass
}