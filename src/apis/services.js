import axios from "axios";


const BASE_URL = "https://api-products-crud-b1t1.onrender.com/api";

export const getAllProducts = () => {
    const response = axios.get(`${BASE_URL}/products`)
    return response
}
 export const filterProducts=(filter)=>{
    const response = axios.get(`${BASE_URL}/products`,{params:filter})
    return response
 }

export const createProduct = (formdata) => {
    const response = axios.post(`${BASE_URL}/products`, formdata)
    return response
}

export const updateProduct = (id, formdata)=>{
    const resssssponse = axios.put(`${BASE_URL}/products/${id}`, formdata)
    return resssssponse
}

export const deleteProduct = (id)=>{
    const response = axios.delete(`${BASE_URL}/products/${id}`)
    return response
}