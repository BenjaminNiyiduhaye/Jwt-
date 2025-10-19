import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { login } from "../service/UserService"
import { getRoleFromToken } from "../utils/UserToken"

const Login = () => {

    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const result = await login(email, password)
            const role = getRoleFromToken(result.Token)
            if (role === "admin") {
                navigate("/dashboard")
                return;
            }
            navigate("/landing")
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-white">
            <div className="w-full flex items-center justify-center">
                <div className="w-3/4 max-w-md p-8 bg-white shadow-lg rounded-lg">
                    <h2 className="text-2xl font-bold text-blue-600 mb-6">Sign up</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm mb-2">Email</label>
                            <input
                                type="email"
                                name="email"
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition" type="submit">
                            Login
                        </button>
                    </form>
                    <p className="mt-6 text-sm text-center text-gray-600">
                        Don't have an account?
                        <a href="/register" className="text-blue-600 hover:underline">
                            Register
                        </a>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login
