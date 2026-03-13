import React, { useState } from 'react'
import Layout from '../../components/Layout/Layout'
import { useNavigate } from 'react-router-dom'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import bureau from '../../assets/meuble-1.jpg'



const materielsData = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    reference: 'TIC/MOB/123/2022',
    type: 'Mobilier',
    dateAchat: 'August 27th, 1999',
    description: 'some description about\nsome description about\nsome description about',
    utilisateur: { initiales: 'DU', nom: 'Didier Urgo' },
    images: [bureau, bureau, bureau],
    mainImage: bureau,
}))

const MaterielsList = () => {
    const navigate = useNavigate()
    const [currentPage, setCurrentPage] = useState(1)
    const [perPage] = useState(4)

    const total = materielsData.length
    const totalPages = Math.ceil(total / perPage)
    const start = (currentPage - 1) * perPage
    const paginated = materielsData.slice(start, start + perPage)

    return (
        <Layout title="Materiels" pageActive="4">
          <div className="px-6 py-4">
            {/* Bouton Nouveau matériel */}
            <div className="flex justify-end mb-6">
                <button
                    className="btn bg-[#2D3E50] text-white hover:bg-[#1e2d3d] border-none rounded-lg gap-2"
                    onClick={() => navigate('/materiels/nouveau')}
                >
                    <FiPlus className="w-4 h-4" />
                    Nouveau materiel
                </button>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Total Utilisateur</p>
                    <p className="text-4xl font-bold text-gray-800">50</p>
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

            {/* Grille des matériels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {paginated.map((mat) => (
                    <div key={mat.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">

                        {/* Images + actions */}
                        <div className="flex gap-3 mb-4">
                            {/* Image principale */}
                            <div className="flex-1 rounded-xl overflow-hidden bg-gray-50 h-44">
                                <img src={mat.mainImage} alt="materiel" className="w-full h-full object-cover" />
                            </div>

                            {/* Miniatures + icônes */}
                            <div className="flex flex-col gap-2 justify-between">
                                {/* Icônes delete/edit */}
                                <div className="flex flex-col items-end gap-1 mb-1">
                                    <button
                                        onClick={() => console.log('Supprimer', mat.id)}
                                        className="text-red-400 hover:text-red-600 transition-colors"
                                    >
                                        <FiTrash2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => navigate(`/materiels/edit/${mat.id}`)}
                                        className="text-purple-400 hover:text-purple-600 transition-colors"
                                    >
                                        <FiEdit2 className="w-4 h-4" />
                                    </button>
                                </div>

                                 {/* 3 miniatures */}
                                {mat.images.map((img, idx) => (
                                    <div key={idx} className="w-16 h-12 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                                        <img src={img} alt={`vue ${idx + 1}`} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Référence / Type / Date */}
                        <div className="flex gap-6 mb-3">
                            <div>
                                <p className="text-xs text-gray-400 font-medium">Reference</p>
                                <p className="text-sm font-bold text-gray-800">{mat.reference}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium">Type</p>
                                <p className="text-sm font-bold text-gray-800">{mat.type}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium">Date d'achat</p>
                                <p className="text-sm font-bold text-gray-800">{mat.dateAchat}</p>
                            </div>
                        </div>

                        <hr className="border-gray-100 mb-3" />

                        {/* Description + Utilisateur */}
                        <div className="flex justify-between items-start gap-4">
                            <div className="flex-1">
                                <p className="text-xs text-gray-400 font-medium mb-1">Description</p>
                                <p className="text-sm font-semibold text-gray-800 whitespace-pre-line leading-5">
                                    {mat.description}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium mb-2">Utilisateur actuel</p>
                                <div className="flex items-center gap-2">
                                    <div className="w-9 h-9 rounded-full bg-[#1a202c] flex items-center justify-center text-white text-xs font-bold">
                                        {mat.utilisateur.initiales}
                                    </div>
                                    <span className="text-sm font-semibold text-gray-700">{mat.utilisateur.nom}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-400">
                    Showing {start + 1} to {Math.min(start + perPage, total)} of {total} results
                </p>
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

            {/* Footer */}
            <p className="text-center text-xs text-gray-300 mt-10">2023. TIC AGRO BUSINESS CENTER</p>
          </div>
        </Layout>
    )
}

export default MaterielsList