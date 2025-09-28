import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";
export async function getUserToken(){
    const encodedToken =     (await cookies()).get("next-auth.session-token")?.value 
        const decryptToken= await decode({ token : encodedToken , secret : process.env.NEXTAUTH_SECRET!})
        const token = decryptToken?.token 
    return token ;
}

export async function getUserTokenList(){
    const encodedToken =     (await cookies()).get("next-auth.session-token")?.value 
        const decryptToken= await decode({ token : encodedToken , secret : process.env.NEXTAUTH_SECRET!})
        const token = decryptToken?.token 
         console.log('Decoded user token:', token)
    return token ;
}