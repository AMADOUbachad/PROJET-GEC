import React, { useState } from 'react'
import Layout from '../../components/Layout/Layout'
import { useNavigate } from 'react-router-dom'
import { FiUser, FiFileText, FiCalendar, FiMapPin, FiShield, FiChevronLeft } from 'react-icons/fi'

const tabs = [
    { id: 'infos',    label: 'Informations personnelles', icon: <FiUser /> },
    { id: 'contrat',  label: 'Contrat',                   icon: <FiFileText /> },
    { id: 'absences', label: 'Historique absences',       icon: <FiCalendar /> },
    { id: 'missions', label: 'Affectation missions',      icon: <FiMapPin /> },
    { id: 'roles',    label: 'Rôles & Accès',             icon: <FiShield /> },
]

const initialForm = {
    civilite: 'M.',
    nom: '', prenom: '', poste: '',
    telephone: '', email: '', adresse: '',
    dateEmbauche: '',
    casierJudiciaire: 'Vierge',
    situationMatrimoniale: '',
    urgenceNom: '', urgenceTelephone: '', urgenceLien: '',
    photo: null,
    typeContrat: '', dateDebutContrat: '', dateFinContrat: '', salaire: '',
    role: 'Employé', team: '',
}

const EmployeCreate = () => {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('infos')
    const [form, setForm] = useState(initialForm)
    const [photoPreview, setPhotoPreview] = useState(null)

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    const handlePhoto = (e) => {
        const file = e.target.files[0]
        if (file) {
            setForm(prev => ({ ...prev, photo: file }))
            setPhotoPreview(URL.createObjectURL(file))
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Données employé :', form)
        // Remplace par ton appel API
        navigate('/liste-des-employes')
    }

    const inputClass = "input input-bordered w-full bg-white text-gray-800 border border-[#2D3E50] focus:outline-none focus:border-[#2D3E50] rounded-lg"
    const selectClass = "select select-bordered w-full bg-white text-gray-800 border border-[#2D3E50] focus:outline-none rounded-lg"
    const labelClass = "text-sm font-medium text-gray-600 mb-1 block"

    return (
        <Layout title="Nouvel Employé" pageActive="2">
            <div className="px-6 py-4">
                {/* Bouton retour */}
                <button
                    onClick={() => navigate('/liste-des-employes')}
                    className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#2D3E50] mb-6 transition-colors"
                >
                    <FiChevronLeft /> Retour à la liste
                </button>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

                    {/* Tabs */}
                    <div className="flex overflow-x-auto border-b border-gray-100">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold whitespace-nowrap transition-all border-b-2
                                    ${activeTab === tab.id
                                        ? 'border-[#2D3E50] text-[#2D3E50] bg-slate-50'
                                        : 'border-transparent text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                {tab.icon} {tab.label}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 md:p-8">

                        {/* ONGLET : Informations personnelles */}
                        {activeTab === 'infos' && (
                            <div className="space-y-6">
                                <h2 className="text-lg font-bold text-[#2D3E50] border-b pb-2">Fiche Employé</h2>

                                {/* Photo + Nom */}
                                <div className="flex flex-col md:flex-row gap-6 items-start">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-24 h-24 rounded-full bg-slate-100 border-2 border-[#2D3E50] overflow-hidden flex items-center justify-center">
                                            {photoPreview
                                                ? <img src={photoPreview} alt="preview" className="w-full h-full object-cover" />
                                                : <FiUser className="w-10 h-10 text-gray-300" />
                                            }
                                        </div>
                                        <label className="btn btn-sm bg-[#2D3E50] text-white border-none hover:bg-[#1e2d3d] cursor-pointer">
                                            Choisir photo
                                            <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
                                        </label>
                                    </div>

                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className={labelClass}>Civilité</label>
                                            <select name="civilite" value={form.civilite} onChange={handleChange} className={selectClass}>
                                                <option>M.</option>
                                                <option>Mme</option>
                                                <option>Dr</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className={labelClass}>Nom <span className="text-red-500">*</span></label>
                                            <input name="nom" value={form.nom} onChange={handleChange} className={inputClass} required />
                                        </div>
                                        <div>
                                            <label className={labelClass}>Prénom <span className="text-red-500">*</span></label>
                                            <input name="prenom" value={form.prenom} onChange={handleChange} className={inputClass} required />
                                        </div>
                                    </div>
                                </div>

                                {/* Poste / Téléphone / Email */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label className={labelClass}>Poste <span className="text-red-500">*</span></label>
                                        <input name="poste" value={form.poste} onChange={handleChange} className={inputClass} required />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Téléphone</label>
                                        <input name="telephone" value={form.telephone} onChange={handleChange} type="tel" className={inputClass} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Email</label>
                                        <input name="email" value={form.email} onChange={handleChange} type="email" className={inputClass} />
                                    </div>
                                </div>

                                {/* Adresse / Date d'embauche */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>Adresse</label>
                                        <input name="adresse" value={form.adresse} onChange={handleChange} className={inputClass} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Date d'embauche</label>
                                        <input name="dateEmbauche" value={form.dateEmbauche} onChange={handleChange} type="date" className={inputClass} />
                                    </div>
                                </div>

                                {/* Casier / Situation matrimoniale */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>Casier Judiciaire</label>
                                        <select name="casierJudiciaire" value={form.casierJudiciaire} onChange={handleChange} className={selectClass}>
                                            <option>Vierge</option>
                                            <option>Non vierge</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Situation Matrimoniale</label>
                                        <select name="situationMatrimoniale" value={form.situationMatrimoniale} onChange={handleChange} className={selectClass}>
                                            <option value="">-- Sélectionner --</option>
                                            <option>Célibataire</option>
                                            <option>Marié(e)</option>
                                            <option>Divorcé(e)</option>
                                            <option>Veuf/Veuve</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Urgence */}
                                <div>
                                    <h3 className="text-sm font-bold text-[#2D3E50] uppercase tracking-wide mb-3 border-b pb-1">
                                        Personne à contacter en cas d'urgence
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className={labelClass}>Nom complet</label>
                                            <input name="urgenceNom" value={form.urgenceNom} onChange={handleChange} className={inputClass} />
                                        </div>
                                        <div>
                                            <label className={labelClass}>Téléphone</label>
                                            <input name="urgenceTelephone" value={form.urgenceTelephone} onChange={handleChange} type="tel" className={inputClass} />
                                        </div>
                                        <div>
                                            <label className={labelClass}>Lien de parenté</label>
                                            <input name="urgenceLien" value={form.urgenceLien} onChange={handleChange} placeholder="Ex: Épouse, Père..." className={inputClass} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ONGLET : Contrat */}
                        {activeTab === 'contrat' && (
                            <div className="space-y-6">
                                <h2 className="text-lg font-bold text-[#2D3E50] border-b pb-2">Gestion du Contrat</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>Type de contrat</label>
                                        <select name="typeContrat" value={form.typeContrat} onChange={handleChange} className={selectClass}>
                                            <option value="">-- Sélectionner --</option>
                                            <option>CDI</option>
                                            <option>CDD</option>
                                            <option>Stage</option>
                                            <option>Intérim</option>
                                            <option>Freelance</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Salaire (FCFA)</label>
                                        <input name="salaire" value={form.salaire} onChange={handleChange} type="number" className={inputClass} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Date de début</label>
                                        <input name="dateDebutContrat" value={form.dateDebutContrat} onChange={handleChange} type="date" className={inputClass} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Date de fin <span className="text-gray-400 text-xs">(si CDD)</span></label>
                                        <input name="dateFinContrat" value={form.dateFinContrat} onChange={handleChange} type="date" className={inputClass} />
                                    </div>
                                </div>
                                <div>
                                    <label className={labelClass}>Document du contrat (PDF)</label>
                                    <input type="file" accept=".pdf" className="file-input file-input-bordered w-full border-[#2D3E50] rounded-lg" />
                                </div>
                            </div>
                        )}

                        {/* ONGLET : Historique absences */}
                        {activeTab === 'absences' && (
                            <div className="space-y-6">
                                <h2 className="text-lg font-bold text-[#2D3E50] border-b pb-2">Historique des Absences</h2>
                                <div className="overflow-x-auto">
                                    <table className="table w-full text-sm">
                                        <thead className="bg-slate-50 text-gray-600">
                                            <tr>
                                                <th>Date début</th>
                                                <th>Date fin</th>
                                                <th>Motif</th>
                                                <th>Statut</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td colSpan="4" className="text-center text-gray-400 py-10">
                                                    Aucune absence enregistrée pour cet employé.
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* ONGLET : Affectation missions */}
                        {activeTab === 'missions' && (
                            <div className="space-y-6">
                                <h2 className="text-lg font-bold text-[#2D3E50] border-b pb-2">Affectation aux Missions</h2>
                                <div className="overflow-x-auto">
                                    <table className="table w-full text-sm">
                                        <thead className="bg-slate-50 text-gray-600">
                                            <tr>
                                                <th>Mission</th>
                                                <th>Date début</th>
                                                <th>Date fin</th>
                                                <th>Statut</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td colSpan="4" className="text-center text-gray-400 py-10">
                                                    Aucune mission affectée pour le moment.
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* ONGLET : Rôles & Accès */}
                        {activeTab === 'roles' && (
                            <div className="space-y-6">
                                <h2 className="text-lg font-bold text-[#2D3E50] border-b pb-2">Attribution des Rôles</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>Rôle dans le système</label>
                                        <select name="role" value={form.role} onChange={handleChange} className={selectClass}>
                                            <option>Employé</option>
                                            <option>Manager</option>
                                            <option>Administrateur</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Département / Équipe</label>
                                        <input name="team" value={form.team} onChange={handleChange} className={inputClass} placeholder="Ex: Développement/TIC" />
                                    </div>
                                </div>

                                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                                    <p className="text-sm font-semibold text-gray-700 mb-3">Permissions associées au rôle :</p>
                                    {form.role === 'Administrateur' && (
                                        <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                                            <li>Accès total à toutes les fonctionnalités</li>
                                            <li>Gestion des utilisateurs et des rôles</li>
                                            <li>Gestion des contrats et documents</li>
                                            <li>Validation des absences et missions</li>
                                        </ul>
                                    )}
                                    {form.role === 'Manager' && (
                                        <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                                            <li>Gestion de son équipe</li>
                                            <li>Validation des absences de son équipe</li>
                                            <li>Affectation aux missions</li>
                                            <li>Consultation des rapports</li>
                                        </ul>
                                    )}
                                    {form.role === 'Employé' && (
                                        <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                                            <li>Consultation de sa propre fiche</li>
                                            <li>Soumission de demandes d'absence</li>
                                            <li>Consultation des missions assignées</li>
                                        </ul>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Boutons d'action */}
                        <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
                            <button
                                type="button"
                                onClick={() => navigate('/liste-des-employes')}
                                className="btn btn-ghost border border-gray-200 rounded-lg"
                            >
                                Annuler
                            </button>
                            <button
                                type="submit"
                                className="btn bg-[#2D3E50] text-white hover:bg-[#1e2d3d] border-none rounded-lg px-8"
                            >
                                Enregistrer l'employé
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </Layout>
    )
}

export default EmployeCreate