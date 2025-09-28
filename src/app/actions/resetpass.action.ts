
import axios from 'axios'
async function getResetPass({ email, password }: { email: string; password: string }) {
  try {
    const response = await axios.put(
      `https://ecommerce.routemisr.com/api/v1/auth/resetPassword`,
      { email, newPassword: password }
    );
    return {
      status: response.status,
      message: response?.data?.message,
      data: response.data,
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return {
        status: error.response?.status,
        message: error?.response?.data?.message || "An Error Occurred",
      };
    }
  }
}
export {
    getResetPass
}