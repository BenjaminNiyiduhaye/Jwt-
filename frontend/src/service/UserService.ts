import axios from "axios"
// import { getRoleFromToken } from "../utils/UserToken"

const API_URL = import.meta.env.VITE_BACKEND_URL

export const register = async (fullName: string, email: string, password: string, confirmPassword: string ) => {
    try {
        if (confirmPassword === password) {
            const response = await axios.post(`${API_URL}users/register`, {
                fullName,
                email,
                password
            })
            console.log("Register Successfull")
            return response.data
        }else {
            console.error("Password must match")
        }
    } catch (error) {
        console.error("Register Error ", error)
    }
}

export const login = async (email: string, password: string ) => {
    try {
        const response = await axios.post(`${API_URL}users/login`, {
            email,
            password
        })
        if (response.data.Token) {
            localStorage.setItem("userTokens", response.data.Token)
            localStorage.setItem("users", JSON.stringify(response.data.user))
            // const role = getRoleFromToken(response.data.Token)
            // console.log(role)
        }
        return response.data
    } catch (error) {
        console.error("Login Error ", error)
    }
}

export const logout = async () => {
    localStorage.removeItem("userTokens")
    localStorage.removeItem("users")
    console.log("Logout Successfull")
}

export const getToken = () => {
    return localStorage.getItem("userToken")
}

export const getAllUsers = async () => {
    try {
        const token = getToken()
        const response = await axios.get(`${API_URL}users`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return response.data
    } catch (error) {
        console.error("Get All Users Error ", error)
    }
}

export const deleteUser = async (userId: string) => {
    try {
        const token = getToken()
        const response = await axios.delete(`${API_URL}users/${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        console.log("User Deleted Successfully")
        return response.data
    } catch (error) {
        console.error("Delete User Error ", error)
    }
}

export const updateUser = async (userId: string, userData: { fullName: string, email: string }) => {
    try {
        const token = getToken()
        const response = await axios.put(`${API_URL}users/${userId}`, userData, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        console.log("User Updated Successfully")
        return response.data
    } catch (error) {
        console.error("Update User Error ", error)
    }
}
