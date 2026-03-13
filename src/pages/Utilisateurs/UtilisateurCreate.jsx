import React, { useState } from 'react'
import Layout from '../../components/Layout/Layout'
import { useNavigate } from 'react-router-dom'
import { FiChevronLeft } from 'react-icons/fi'

const UtilisateurCreate = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState({ nom: '', email: '', role: '' })
    const [error, setError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!form.nom || !form.email || !form.role) {
            setError('Veuillez remplir tous les champs.')
            return
        }
        console.log('Nouvel utilisateur :', form)
        // Remplace par ton appel API
        navigate('/utilisateurs')
    }

    const inputClass = "w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#2D3E50] bg-white text-gray-800 text-sm"
    const labelClass = "block font-bold text-[#1a202c] mb-2 text-sm"

    return (
        <Layout title="Créer un utilisateur" pageActive="3">
        <div className="px-6 py-4">
            {/* Bouton retour */}
            <button
                onClick={() => navigate('/utilisateurs')}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#2D3E50] mb-6 transition-colors"
            >
                <FiChevronLeft /> Retour à la liste
            </button>

            {/* Card formulaire */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 min-h-[500px] flex flex-col justify-between">

                <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-3xl w-full">

                    {/* Message d'erreur */}
                    {error && (
                        <div className="alert alert-error text-sm py-2">
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Nom et Prénoms */}
                    <div>
                        <label className={labelClass}>Nom et Prenoms</label>
                        <input
                            type="text"
                            name="nom"
                            value={form.nom}
                            onChange={handleChange}
                            className={inputClass}
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className={labelClass}>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className={inputClass}
                        />
                    </div>

                    {/* Role */}
                    <div>
                        <label className={labelClass}>Role</label>
                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value=""></option>
                            <option value="Administrateur">Administrateur</option>
                            <option value="Manager">Manager</option>
                            <option value="Employé">Employé</option>
                        </select>
                    </div>

                </form>

                {/* Bouton Enregistrer en bas à droite */}
                <div className="flex justify-end mt-10">
                    <button
                        onClick={handleSubmit}
                        className="btn bg-[#1a202c] text-white hover:bg-[#2D3E50] border-none rounded-lg px-6 py-3"
                    >
                        Enregistrer
                    </button>
                </div>

            </div>

            {/* Footer */}
            <p className="text-center text-xs text-gray-300 mt-8">2023. TIC AGRO BUSINESS CENTER</p>
        </div>
        </Layout>
    )
}

export default UtilisateurCreate 