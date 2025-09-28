import axios from "axios";



async function getVerifyCode({resetCode} : {resetCode : number}){
    try {
  const response =   await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`,{resetCode});
  return {
    data : response?.data, //.data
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
    getVerifyCode
}