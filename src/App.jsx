import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import EmployeList from './pages/Employes/EmployeList'
import EmployeCreate from './pages/Employes/EmployeCreate'
import UtilisateurList from './pages/Utilisateurs/UtilisateurList'
import UtilisateurCreate from './pages/Utilisateurs/UtilisateurCreate'
import MaterielsList from './pages/Materiels/MaterielsList'
import Dashboard from './pages/Dashboard'
import Error from './pages/Error'


const App = () => {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path='/' element={<Login />} />
                    <Route path='/admin' element={<Dashboard />} />
                    <Route path='/liste-des-employes' element={<EmployeList />} />
                    <Route path="/nouveau-employes" element={<EmployeCreate />} />
                    <Route path="/utilisateurs" element={<UtilisateurList />} />
                    <Route path="/nouveau-utilisateurs" element={<UtilisateurCreate />} />
                    <Route path="/materiels" element={<MaterielsList />} />
                    <Route path='/*' element={<Error />} />
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default App
