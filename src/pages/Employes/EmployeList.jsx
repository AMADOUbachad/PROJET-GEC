import React, { useState } from 'react'
import Layout from '../../components/Layout/Layout'
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

// Données fictives — remplace par tes vraies données
const EMPLOYES_DATA = [
    { id: 1, nom: 'M. TOYO Luc', role: 'Developpeur', team: 'Developpement/TIC', color: 'from-purple-400 to-purple-500', photo: null },
    { id: 2, nom: 'M. TOYO Luc', role: 'Developpeur', team: 'Developpement/TIC', color: 'from-purple-400 to-purple-500', photo: null },
    { id: 3, nom: 'M. TOYO Luc', role: 'Comptable', team: 'Comptabilité', color: 'from-blue-300 to-blue-400', photo: null },
    { id: 4, nom: 'M. TOYO Luc', role: 'Comptable', team: 'Comptabilité', color: 'from-blue-300 to-blue-400', photo: null },
    { id: 5, nom: 'M. TOYO Luc', role: 'Developpeur', team: 'Developpement/TIC', color: 'from-purple-400 to-purple-500', photo: null },
    { id: 6, nom: 'M. TOYO Luc', role: 'Developpeur', team: 'Developpement/TIC', color: 'from-purple-400 to-purple-500', photo: null },
]

const STATS = [
    { label: 'Total Employés', value: 50 },
    { label: 'Product Inventory', value: 246 },
    { label: 'Average price', value: '253.79' },
]

const EmployeList = () => {
    const navigate = useNavigate()
    const [currentPage, setCurrentPage] = useState(1)
    const [perPage, setPerPage] = useState(5)

    const totalResults = EMPLOYES_DATA.length
    const totalPages = Math.ceil(totalResults / perPage)
    const paginated = EMPLOYES_DATA.slice((currentPage - 1) * perPage, currentPage * perPage)

    const handleDelete = (id) => {
        // Ajoute ici ta logique de suppression
        console.log('Supprimer employé', id)
    }

    const handleEdit = (id) => {
        // Ajoute ici ta logique d'édition
        console.log('Modifier employé', id)
    }

    return (
        <Layout title="Employés" pageActive="2">
             <div className="px-6 py-4">
            {/* Bouton Nouvel employé */}
            <div className="flex justify-end mb-6">
                <button className="btn bg-[#2D3E50] text-white hover:bg-[#1e2d3d] border-none rounded-lg gap-2" onClick={() => navigate('/nouveau-employes')}>
                    <FiPlus className="w-4 h-4" />
                    Nouvel employé
                </button>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {STATS.map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl shadow-sm p-5 border border-slate-100">
                        <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Grille des employés */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {paginated.map((emp) => (
                    <div key={emp.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                        {/* Barre colorée en haut */}
                        <div className={`h-2 w-full bg-gradient-to-r ${emp.color}`} />

                        <div className="p-5">
                            {/* Actions + Photo */}
                            <div className="relative flex justify-center mb-3">
                                {/* Icônes edit/delete en haut à droite */}
                                <div className="absolute right-0 top-0 flex gap-2">
                                    <button
                                        onClick={() => handleEdit(emp.id)}
                                        className="text-purple-400 hover:text-purple-600 transition-colors"
                                    >
                                        <FiEdit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(emp.id)}
                                        className="text-red-400 hover:text-red-600 transition-colors"
                                    >
                                        <FiTrash2 className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Photo */}
                                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${emp.color} flex items-center justify-center overflow-hidden border-2 border-white shadow`}>
                                    {emp.photo
                                        ? <img src={emp.photo} alt={emp.nom} className="w-full h-full object-cover" />
                                        : <span className="text-white text-xl font-bold">
                                            {emp.nom.charAt(0)}
                                          </span>
                                    }
                                </div>
                            </div>

                            {/* Nom */}
                            <p className="text-center font-bold text-gray-800 mb-4">{emp.nom}</p>

                            {/* Badges ROLE / TEAM */}
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-3">
                                    <span className="badge bg-purple-200 text-purple-700 border-none text-xs font-semibold px-3 py-2 min-w-16 text-center">
                                        ROLE
                                    </span>
                                    <span className="text-sm text-gray-700">{emp.role}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="badge bg-purple-200 text-purple-700 border-none text-xs font-semibold px-3 py-2 min-w-16 text-center">
                                        TEAM
                                    </span>
                                    <span className="text-sm text-gray-700">{emp.team}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">

                {/* Info résultats */}
                <span>
                    Showing {(currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, totalResults)} of {totalResults} results
                </span>

                {/* Per page selector */}
                <div className="flex items-center gap-2">
                    <select
                        value={perPage}
                        onChange={(e) => { setPerPage(Number(e.target.value)); setCurrentPage(1) }}
                        className="select select-bordered select-sm w-16 border-slate-300 focus:outline-none"
                    >
                        {[5, 10, 20].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                    <span>per page</span>
                </div>

                {/* Numéros de pages */}
                <div className="flex items-center gap-1">
                    {/* Précédent */}
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(p => p - 1)}
                        className="btn btn-sm btn-ghost disabled:opacity-30"
                    >
                        ‹
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`btn btn-sm ${currentPage === page ? 'bg-[#2D3E50] text-white border-none' : 'btn-ghost'}`}
                        >
                            {page}
                        </button>
                    ))}

                    {/* Suivant */}
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(p => p + 1)}
                        className="btn btn-sm btn-ghost disabled:opacity-30"
                    >
                        ›
                    </button>
                </div>
            </div>

            </div>
        </Layout>
    )
}

export default EmployeList