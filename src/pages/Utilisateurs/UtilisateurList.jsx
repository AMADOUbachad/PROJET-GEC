import React, { useState } from 'react'
import Layout from '../../components/Layout/Layout'
import { useNavigate } from 'react-router-dom'
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiChevronUp, FiChevronDown } from 'react-icons/fi'
import { BsLayoutWtf } from 'react-icons/bs'
import { TbFilter } from 'react-icons/tb'

// Données fictives — remplace par ton appel API
const utilisateursData = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    nom: `Utilisateur ${i + 1}`,
    email: `user${i + 1}@utc-services.com`,
    role: ['Administrateur', 'Manager', 'Employé'][i % 3],
}))



const UtilisateurList = () => {
    const navigate = useNavigate()
    const [search, setSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [perPage, setPerPage] = useState(5)
    const [selectedIds, setSelectedIds] = useState([])
    const [sortField, setSortField] = useState(null)
    const [sortOrder, setSortOrder] = useState('asc')

    // Recherche
    const filtered = utilisateursData.filter(u =>
        u.nom.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.role.toLowerCase().includes(search.toLowerCase())
    )

    // Tri
    const sorted = [...filtered].sort((a, b) => {
        if (!sortField) return 0
        return sortOrder === 'asc'
            ? a[sortField].localeCompare(b[sortField])
            : b[sortField].localeCompare(a[sortField])
    })

    // Pagination
    const total = sorted.length
    const totalPages = Math.ceil(total / perPage)
    const start = (currentPage - 1) * perPage
    const paginated = sorted.slice(start, start + perPage)

    const handleSort = (field) => {
        if (sortField === field) setSortOrder(o => o === 'asc' ? 'desc' : 'asc')
        else { setSortField(field); setSortOrder('asc') }
    }

    const toggleSelect = (id) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        )
    }

    const toggleSelectAll = () => {
        const pageIds = paginated.map(u => u.id)
        const allSelected = pageIds.every(id => selectedIds.includes(id))
        setSelectedIds(prev =>
            allSelected ? prev.filter(id => !pageIds.includes(id)) : [...new Set([...prev, ...pageIds])]
        )
    }

    const SortIcon = ({ field }) => (
        <span className="inline-flex flex-col ml-1">
            <FiChevronUp className={`w-3 h-3 ${sortField === field && sortOrder === 'asc' ? 'text-[#2D3E50]' : 'text-gray-300'}`} />
            <FiChevronDown className={`w-3 h-3 -mt-1 ${sortField === field && sortOrder === 'desc' ? 'text-[#2D3E50]' : 'text-gray-300'}`} />
        </span>
    )

    return (
        <Layout title="Utilisateurs" pageActive="3">
            <div className="px-6 py-4">
                {/* Bouton Nouvel utilisateur */}
                <div className="flex justify-end mb-6">
                    <button
                        className="btn bg-[#2D3E50] text-white hover:bg-[#1e2d3d] border-none rounded-lg gap-2"
                        onClick={() => navigate('/nouveau-utilisateurs')}
                    >
                        <FiPlus className="w-4 h-4" />
                        Nouvel utilisateur
                    </button>
                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                        <p className="text-sm text-gray-500 mb-1">Total Utilisateur</p>
                        <p className="text-4xl font-bold text-gray-800">{utilisateursData.length}</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                        <p className="text-sm text-gray-500 mb-1">Product Inventory</p>
                        <p className="text-4xl font-bold text-gray-800">246</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                        <p className="text-sm text-gray-500 mb-1">Average price</p>
                        <p className="text-4xl font-bold text-gray-800">253.79</p>
                    </div>
                </div>

                {/* Table card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

                    {/* Barre de recherche + icônes */}
                    <div className="flex items-center justify-end gap-3 px-6 py-4 border-b border-gray-100">
                        <div className="relative">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search"
                                value={search}
                                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
                                className="input input-bordered pl-9 pr-4 py-2 text-sm rounded-full border-gray-200 focus:outline-none focus:border-[#2D3E50] w-60 bg-white"
                            />
                        </div>
                        <button className="btn btn-ghost btn-sm p-2 border border-gray-200 rounded-lg">
                            <BsLayoutWtf className="w-4 h-4 text-gray-500" />
                        </button>
                        <button className="btn btn-ghost btn-sm p-2 border border-gray-200 rounded-lg">
                            <TbFilter className="w-4 h-4 text-gray-500" />
                        </button>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="table w-full text-sm">
                            <thead className="text-gray-500 border-b border-gray-100">
                                <tr>
                                    <th className="w-10">
                                        <input
                                            type="checkbox"
                                            style={{ accentColor: '#2D3E50' }}
                                            className="w-4 h-4 cursor-pointer"
                                            checked={paginated.length > 0 && paginated.every(u => selectedIds.includes(u.id))}
                                            onChange={toggleSelectAll}
                                        />
                                    </th>
                                    <th className="cursor-pointer" onClick={() => handleSort('nom')}>
                                        <span className="flex items-center gap-1">
                                            Nom et Prenom <SortIcon field="nom" />
                                        </span>
                                    </th>
                                    <th className="cursor-pointer" onClick={() => handleSort('email')}>
                                        <span className="flex items-center gap-1">
                                            e-mail <SortIcon field="email" />
                                        </span>
                                    </th>
                                    <th className="cursor-pointer" onClick={() => handleSort('role')}>
                                        <span className="flex items-center gap-1">
                                            Role <SortIcon field="role" />
                                        </span>
                                    </th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginated.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center text-gray-400 py-10">
                                            Aucun utilisateur trouvé.
                                        </td>
                                    </tr>
                                ) : (
                                    paginated.map((u) => (
                                        <tr key={u.id} className="border-b border-gray-50 hover:bg-slate-50 transition-colors">
                                            <td>
                                                <input
                                                    type="checkbox"
                                                    style={{ accentColor: '#2D3E50' }}
                                                    className="w-4 h-4 cursor-pointer"
                                                    checked={selectedIds.includes(u.id)}
                                                    onChange={() => toggleSelect(u.id)}
                                                />
                                            </td>
                                            <td className="font-medium text-gray-700">{u.nom}</td>
                                            <td className="text-gray-500">{u.email}</td>
                                            <td className="text-gray-500">{u.role}</td>
                                            <td>
                                                <div className="flex items-center gap-4 justify-end">
                                                    <button
                                                        onClick={() => navigate(`/utilisateurs/edit/${u.id}`)}
                                                        className="flex items-center gap-1 text-amber-500 hover:text-amber-600 font-medium transition-colors"
                                                    >
                                                        <FiEdit2 className="w-3.5 h-3.5" /> Edit
                                                    </button>
                                                    <button
                                                        onClick={() => console.log('Supprimer', u.id)}
                                                        className="flex items-center gap-1 text-red-400 hover:text-red-600 font-medium transition-colors"
                                                    >
                                                        <FiTrash2 className="w-3.5 h-3.5" /> Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-gray-100">
                        <p className="text-sm text-gray-400">
                            Showing {total === 0 ? 0 : start + 1} to {Math.min(start + perPage, total)} of {total} results
                        </p>

                        <div className="flex items-center gap-2">
                            <select
                                value={perPage}
                                onChange={(e) => { setPerPage(Number(e.target.value)); setCurrentPage(1) }}
                                className="select select-bordered select-sm border-gray-200 rounded-lg bg-white text-gray-700"
                            >
                                {[5, 10, 20, 50].map(n => (
                                    <option key={n} value={n}>{n}</option>
                                ))}
                            </select>
                            <span className="text-sm text-gray-400">per page</span>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="btn btn-sm btn-ghost border border-gray-200 rounded-lg disabled:opacity-30"
                            >
                                &lt;
                            </button>
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map(page => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`btn btn-sm rounded-lg border ${
                                        currentPage === page
                                            ? 'bg-[#2D3E50] text-white border-[#2D3E50]'
                                            : 'btn-ghost border-gray-200 text-gray-600'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="btn btn-sm btn-ghost border border-gray-200 rounded-lg disabled:opacity-30"
                            >
                                &gt;
                            </button>
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <p className="text-center text-xs text-gray-300 mt-8">UTC-SERVICES @ 2026</p>

            </div>
        </Layout>
    )
}

export default UtilisateurList