
"use server"

import axios from "axios";
//import { StringifyOptions } from "querystring";


import { getUserToken } from '@/lib/token.utils';


async function getUserCart() {
    try {
        const token = await getUserToken()

       const response = await axios.get("https://ecommerce.routemisr.com/api/v1/cart", {
    headers: {
        'Content-Type': 'application/json',
        token: token as string,
    }
});
        console.log(response.data, "get user cart");
        return {
            data: response?.data.data,
            status: response.status,
            message: response?.data.message
        }
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            return {
                data: [],
                status: error.response?.status,
                message: error?.response?.data.message || 'An Error Ocuured'
            }
        }

    }
}

async function addProductToCart(productId: string) {
    try {
        const token = await getUserToken()
        console.log('Auth token', token);
        if(!token){
            throw new Error("No Authentication token foubd. please log in")
        }

        const response = await axios.post("https://ecommerce.routemisr.com/api/v1/cart", { productId },
            {
                headers: {
                    'Content-Type': 'application/json',
                    token: token as string
                }
            }
        );
        console.log(response.data, "add to cart");
        return {
            data: response?.data.data,
            status: response.status,
            message: response?.data.message
        }
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            return {
                data: [],
                status: error.response?.status,
                message: error?.response?.data.message || 'An Error Ocuured'
            }
        }

    }
}

async function removeProduct(productId: string) {
    try {
        const token = await getUserToken()

        const response = await axios.delete(`https://ecommerce.routemisr.com/api/vl/cart/${productId}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    token: token as string,
                },
            }
        );
        console.log(response.data, "remove from cart");
        return {
            data: response?.data.data,
            status: response.status,
            message: response?.data.message
        }
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            return {
                data: [],
                status: error.response?.status,
                message: error?.response?.data.message || 'An Error Ocuured'
            }
        }

    }
}
async function updateProduct(productId: string, count : number) {
    try {
        const token = await getUserToken()

        const response = await axios.put(`https://ecommerce.routemisr.com/api/vl/cart/${productId}`,{count},
            {
                headers: {
                    token: token as string,
                },
            }
        );
        console.log(response.data, "update cart");
        return {
            data: response?.data.data,
            status: response.status,
            message: response?.data.message
        }
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            return {
                data: [],
                status: error.response?.status,
                message: error?.response?.data.message || 'An Error Ocuured'
            }
        }

    }
}


export {getUserCart, addProductToCart, removeProduct, updateProduct }


