import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import logo from '../assets/Logo UTC.png'

// Identifiants admin
const ADMIN_EMAIL = 'admin@utc.com'
const ADMIN_PASSWORD = 'admin1234'

const Login = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState({ email: '', password: '', remember: false })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        setTimeout(() => {
            if (form.email === ADMIN_EMAIL && form.password === ADMIN_PASSWORD) {
                // Sauvegarde la session
                if (form.remember) {
                    localStorage.setItem('isAdmin', 'true')
                } else {
                    sessionStorage.setItem('isAdmin', 'true')
                }
                navigate('/admin')
            } else {
                setError('Email ou mot de passe incorrect.')
            }
            setLoading(false)
        }, 600)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-50">
            <div className="card bg-white shadow-xl w-full max-w-md rounded-2xl p-8">

                {/* Header : Logo + Titre */}
                <div className="flex items-center justify-between mb-8">
                    <img src={logo} alt="UTC Services" className="w-16" />
                    <h1 className="text-2xl font-bold text-[#2D3E50] tracking-widest uppercase">
                        Connexion
                    </h1>
                </div>

                {/* Message d'erreur */}
                {error && (
                    <div className="alert alert-error mb-4 text-sm py-2">
                        <span>{error}</span>
                    </div>
                )}

                {/* Formulaire */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                    {/* Email */}
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                            Email address <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className="input w-full rounded-lg bg-white text-gray-800 border border-[#2D3E50] focus:outline-none focus:border-[#2D3E50]"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-700">
                            Password <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            className="input w-full rounded-lg bg-white text-gray-800 border border-[#2D3E50] focus:outline-none focus:border-[#2D3E50]"
                            required
                        />
                    </div>

                    {/* Remember me */}
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            name="remember"
                            id="remember"
                            checked={form.remember}
                            onChange={handleChange}
                            style={{ accentColor: '#2D3E50' }}
                            className="w-4 h-4 cursor-pointer"
                        />
                        <label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer select-none">
                            Remember me
                        </label>
                    </div>

                    {/* Bouton */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn w-full bg-[#2D3E50] text-white hover:bg-[#1e2d3d] border-none rounded-lg mt-2"
                    >
                        {loading
                            ? <span className="loading loading-spinner loading-sm"></span>
                            : 'Se Connecter'
                        }
                    </button>

                    {/* Mot de passe oublié */}
                    <div className="text-center">
                        <Link
                            to="/forgot-password"
                            className="text-sm text-[#2D3E50] hover:underline font-medium"
                        >
                            Mot de passe oublié ?
                        </Link>
                    </div>

                </form>
            </div>
        </div>
    )
}

export default Login