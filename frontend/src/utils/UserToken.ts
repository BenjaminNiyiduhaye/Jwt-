import {jwtDecode, type JwtPayload} from "jwt-decode"

interface CustomerPayLoad extends JwtPayload {
    role?: string
}

export const getRoleFromToken = (token: string) => {
    if (!token){
        return null
    }
    try {
        const decode = jwtDecode<CustomerPayLoad>(token)
        return decode.role || null
    } catch (error) {
        console.error("Error decoding token:", error)
        return null
    }
}