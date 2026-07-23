import { useState } from "react"
import { api } from "../../../services/api.js"
import TwitterBirdIcon from "../../../svgs/TwitterSvg.jsx"
import { Link, useNavigate } from "react-router-dom"
import useAuth from "../../../hooks/useAuth.jsx"

const SignupPage = () => {
  const {setAuthUser} = useAuth()
    const [formData, setFormData] = useState({username: "", email: "", password: "", fullname: ""})
    const [loading , SetLoading] = useState(false)
    const [error , setError] = useState("")

    const navigate = useNavigate()
   
    const handleChange = (e)=>{
        setFormData({...formData, [e.target.name]: e.target.value})
    }

    const handleSubmit = async (e)=>{
        e.preventDefault()
        if (!formData.username || !formData.fullname || !formData.email || !formData.password) {
            setError("Please fill all the fields");
            return;
        }
        setError("")
        SetLoading(true)

        try {
            const response = await api.post('/auth/signup', formData)
            console.log(response.data)
            setAuthUser(response.data)
            
        } catch (error) {
            setError(error.response?.data?.message || "Signup Failed")
            console.log(error)
        }finally{
            SetLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen bg-black text-white font-sans antialiased selection:bg-twitter/30 selection:text-white">
            {/* Left side - Icon (Desktop only) */}
            <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-neutral-950 border-r border-neutral-900 relative overflow-hidden">
                {/* Decorative background radial gradients */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-twitter/5 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none"></div>
                
                <div className="relative group transition-all duration-700 hover:scale-[1.03]">
                    <TwitterBirdIcon size={320} color="blue" className="drop-shadow-[0_0_60px_rgba(29,155,240,0.12)] group-hover:drop-shadow-[0_0_80px_rgba(29,155,240,0.22)] transition-all duration-500 ease-out" />
                </div>
            </div>

            {/* Right side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 py-12 md:px-16 lg:px-24">
                <div className="max-w-md w-full mx-auto space-y-8">
                    {/* Header with mobile logo */}
                    <div className="space-y-4">
                        <div className="lg:hidden flex items-center justify-start">
                            <TwitterBirdIcon size={40} color="white" className="hover:scale-115 transition-transform duration-300 ease-out" />
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-br from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent mt-4">
                            Happening now
                        </h1>
                        <h2 className="text-xl md:text-2xl font-bold text-neutral-200 tracking-wide mt-2">
                            Join today.
                        </h2>
                    </div>

                    {/* Form container */}
                    <div className="bg-neutral-900/30 backdrop-blur-xl border border-neutral-800 p-6 md:p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Full Name */}
                            <div className="relative group">
                                <label className="block text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 group-focus-within:text-twitter transition-colors duration-200">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="fullname"
                                    placeholder="Enter your name"
                                    value={formData.fullname}
                                    onChange={handleChange}
                                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-twitter text-white rounded-xl px-4 py-3 text-sm transition-all duration-300 focus:ring-1 focus:ring-twitter outline-none placeholder:text-neutral-600 hover:border-neutral-700"
                                />
                            </div>

                            {/* Username */}
                            <div className="relative group">
                                <label className="block text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 group-focus-within:text-twitter transition-colors duration-200">
                                    Username
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 text-sm font-semibold select-none">@</span>
                                    <input
                                        type="text"
                                        name="username"
                                        placeholder="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-twitter text-white rounded-xl pl-8 pr-4 py-3 text-sm transition-all duration-300 focus:ring-1 focus:ring-twitter outline-none placeholder:text-neutral-600 hover:border-neutral-700"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="relative group">
                                <label className="block text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 group-focus-within:text-twitter transition-colors duration-200">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-twitter text-white rounded-xl px-4 py-3 text-sm transition-all duration-300 focus:ring-1 focus:ring-twitter outline-none placeholder:text-neutral-600 hover:border-neutral-700"
                                />
                            </div>

                            {/* Password */}
                            <div className="relative group">
                                <label className="block text-[11px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5 group-focus-within:text-twitter transition-colors duration-200">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-twitter text-white rounded-xl px-4 py-3 text-sm transition-all duration-300 focus:ring-1 focus:ring-twitter outline-none placeholder:text-neutral-600 hover:border-neutral-700"
                                />
                            </div>

                            {/* Error Message */}
                            {error && (
                                <div className="flex items-center gap-2 text-red-400 text-xs bg-red-950/20 border border-red-900/40 rounded-xl px-4 py-2.5 animate-fadeIn">
                                    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                    <span>{error}</span>
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-white hover:bg-neutral-200 active:scale-[0.98] text-black font-bold py-3.5 px-6 rounded-full transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-sm select-none"
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <span>Creating account...</span>
                                    </>
                                ) : (
                                    "Create account"
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Footer / Login Link */}
                    <div className="text-center pt-2">
                        <p className="text-sm text-neutral-500">
                            Already have an account?
                            <Link to="/login" className="text-twitter hover:text-twitter-hover hover:underline font-semibold transition-colors duration-200 ml-1">
                                Log in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SignupPage
