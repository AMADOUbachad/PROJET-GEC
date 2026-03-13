import React, { useState } from 'react'
import { MdMenuOpen } from 'react-icons/md'
import logo from '../../assets/Logo UTC.png'
import { AiOutlineHome } from 'react-icons/ai'
import { HiOutlineCollection, HiOutlineDocumentText, HiOutlineShoppingBag, HiOutlineUsers } from "react-icons/hi";
import { FiTag } from "react-icons/fi";
import { FiZap } from 'react-icons/fi'
import { HiOutlineBookmarkSquare } from "react-icons/hi2";
import { MdKeyboardArrowDown } from "react-icons/md";
import { HiOutlineUserGroup } from "react-icons/hi";

const Sidebar = ({ pageActive }) => {

    const [sidebarToggle, setSidebarToggle] = useState(false);
    const [activePage, setActivePage] = useState(pageActive);
    const [tooltip, setTooltip] = useState({ visible: false, text: '', y: 0 });

    const linkClass = (id) =>
        `relative flex items-center w-full text-gray-900 font-semibold text-sm rounded cursor-pointer py-2
        hover:bg-[#2D3E50] hover:text-white
        ${activePage == id ? 'bg-[#2D3E50] text-white' : ''}`;

    const handleMouseEnter = (e, text) => {
        if (!sidebarToggle) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setTooltip({ visible: true, text, y: rect.top + rect.height / 2 });
    };

    const handleMouseLeave = () => {
        setTooltip({ visible: false, text: '', y: 0 });
    };

    const MenuLabel = ({ children }) => (
        <span className={`${sidebarToggle ? 'hidden' : 'block'}`}>{children}</span>
    );

    // Summary personnalisé : texte à gauche, flèche à droite, sans hover en mode réduit
    const SummaryTitle = ({ label, short }) => (
        <summary className={`
            list-none flex items-center cursor-pointer py-2 font-semibold text-sm text-gray-900
            ${sidebarToggle ? 'justify-center' : 'justify-between hover:bg-[#2D3E50] hover:text-white hover:rounded px-2'}
        `}>
            <span>{sidebarToggle ? short : label}</span>
            {!sidebarToggle && <MdKeyboardArrowDown className="w-4 h-4 transition-transform details-open:rotate-180" />}
        </summary>
    );

    return (
        <>
            {/* Tooltip global fixe */}
            {tooltip.visible && (
                <div
                    className="fixed z-[9999] px-3 py-1 bg-[#2D3E50] text-white text-xs rounded shadow-lg whitespace-nowrap pointer-events-none"
                    style={{ top: tooltip.y - 12, left: sidebarToggle ? 72 : 260 }}
                >
                    {tooltip.text}
                </div>
            )}

            <div className={`h-screen bg-white shadow-sm p-3 z-10 overflow-y-auto overflow-x-hidden transition-all duration-300 ${sidebarToggle ? 'w-17.5' : 'w-62.5'}`}>
                <div className="logo flex items-center pb-2 border-b border-slate-200">
                    <MdMenuOpen className='w-5 h-5 text-black min-w-10 cursor-pointer' onClick={() => setSidebarToggle(!sidebarToggle)} />
                    <img src={logo} alt="" className={`w-15 ${sidebarToggle ? 'hidden' : 'block'}`} />
                </div>

                <div className="flex flex-1 flex-col">
                    <a href="/admin" className={`${linkClass(1)} my-3`} onClick={() => setActivePage(1)}
                        onMouseEnter={(e) => handleMouseEnter(e, 'Dashboard')} onMouseLeave={handleMouseLeave}>
                        <AiOutlineHome className='w-5 h-5 min-w-10' />
                        <MenuLabel>Dashboard</MenuLabel>
                    </a>
                    <hr />

                    <div className="flex flex-col py-3 border-b border-slate-200 space-y-3">
                        <a href="/liste-des-employes" className={linkClass(2)} onClick={() => setActivePage(2)}
                            onMouseEnter={(e) => handleMouseEnter(e, 'Employés')} onMouseLeave={handleMouseLeave}>
                            <FiZap className='w-5 h-5 min-w-10' />
                            <MenuLabel>Employés</MenuLabel>
                        </a>
                        <a href="/utilisateurs" className={linkClass(3)} onClick={() => setActivePage(3)}
                            onMouseEnter={(e) => handleMouseEnter(e, 'Utilisateurs')} onMouseLeave={handleMouseLeave}>
                            <HiOutlineUserGroup className='w-5 h-5 min-w-10' />
                            <MenuLabel>Utilisateurs</MenuLabel>
                        </a>
                        <a href="/Materiels" className={linkClass(4)} onClick={() => setActivePage(4)}
                            onMouseEnter={(e) => handleMouseEnter(e, 'Materiels')} onMouseLeave={handleMouseLeave}>
                            <HiOutlineShoppingBag className='w-5 h-5 min-w-10' />
                            <MenuLabel>Materiels</MenuLabel>
                        </a>
                        <a href="#" className={linkClass(5)} onClick={() => setActivePage(5)}
                            onMouseEnter={(e) => handleMouseEnter(e, 'Rapports')} onMouseLeave={handleMouseLeave}>
                            <FiTag className='w-5 h-5 min-w-10' />
                            <MenuLabel>Rapports</MenuLabel>
                        </a>
                        <a href="#" className={linkClass(6)} onClick={() => setActivePage(6)}
                            onMouseEnter={(e) => handleMouseEnter(e, 'Absence & Permission')} onMouseLeave={handleMouseLeave}>
                            <HiOutlineBookmarkSquare className='w-5 h-5 min-w-10' />
                            <MenuLabel>Absence & Permission</MenuLabel>
                        </a>
                        <a href="#" className={linkClass(7)} onClick={() => setActivePage(7)}
                            onMouseEnter={(e) => handleMouseEnter(e, 'Documents')} onMouseLeave={handleMouseLeave}>
                            <HiOutlineBookmarkSquare className='w-5 h-5 min-w-10' />
                            <MenuLabel>Documents</MenuLabel>
                        </a>
                        <a href="#" className={linkClass(8)} onClick={() => setActivePage(8)}
                            onMouseEnter={(e) => handleMouseEnter(e, 'Couriers')} onMouseLeave={handleMouseLeave}>
                            <HiOutlineBookmarkSquare className='w-5 h-5 min-w-10' />
                            <MenuLabel>Couriers</MenuLabel>
                        </a>
                    </div>

                    {/* Mission */}
                    <div className="border-b border-slate-200">
                        <details className="text-sm text-gray-900">
                            <SummaryTitle label="Mission" short="Mi" />
                            <div className="!px-0 text-sm space-y-3 pb-2">
                                <a href="#" className={linkClass(9)} onClick={() => setActivePage(9)}
                                    onMouseEnter={(e) => handleMouseEnter(e, 'Ordre de Mission')} onMouseLeave={handleMouseLeave}>
                                    <HiOutlineDocumentText className='w-5 h-5 min-w-10' />
                                    <MenuLabel>Ordre de Mission</MenuLabel>
                                </a>
                                <a href="#" className={linkClass(10)} onClick={() => setActivePage(10)}
                                    onMouseEnter={(e) => handleMouseEnter(e, 'TDR de Mission')} onMouseLeave={handleMouseLeave}>
                                    <HiOutlineCollection className='w-5 h-5 min-w-10' />
                                    <MenuLabel>TDR de Mission</MenuLabel>
                                </a>
                                <a href="#" className={linkClass(11)} onClick={() => setActivePage(11)}
                                    onMouseEnter={(e) => handleMouseEnter(e, 'Rapport de Mission')} onMouseLeave={handleMouseLeave}>
                                    <HiOutlineUsers className='w-5 h-5 min-w-10' />
                                    <MenuLabel>Rapport de Mission</MenuLabel>
                                </a>
                            </div>
                        </details>
                    </div>

                    {/* Comptabilité */}
                    <div className="border-b border-slate-200">
                        <details className="text-sm text-gray-900">
                            <SummaryTitle label="Comptabilité" short="Co" />
                            <div className="!px-0 text-sm space-y-3 pb-2">
                                <a href="#" className={linkClass(12)} onClick={() => setActivePage(12)}
                                    onMouseEnter={(e) => handleMouseEnter(e, 'Bon de caisse')} onMouseLeave={handleMouseLeave}>
                                    <HiOutlineDocumentText className='w-5 h-5 min-w-10' />
                                    <MenuLabel>Bon de caisse</MenuLabel>
                                </a>
                                <a href="#" className={linkClass(13)} onClick={() => setActivePage(13)}
                                    onMouseEnter={(e) => handleMouseEnter(e, 'Facture ProFormat')} onMouseLeave={handleMouseLeave}>
                                    <HiOutlineCollection className='w-5 h-5 min-w-10' />
                                    <MenuLabel>Facture ProFormat</MenuLabel>
                                </a>
                                <a href="#" className={linkClass(14)} onClick={() => setActivePage(14)}
                                    onMouseEnter={(e) => handleMouseEnter(e, 'Bon de commande')} onMouseLeave={handleMouseLeave}>
                                    <HiOutlineUsers className='w-5 h-5 min-w-10' />
                                    <MenuLabel>Bon de commande</MenuLabel>
                                </a>
                                <a href="#" className={linkClass(15)} onClick={() => setActivePage(15)}
                                    onMouseEnter={(e) => handleMouseEnter(e, 'Bordereaux de livraison')} onMouseLeave={handleMouseLeave}>
                                    <HiOutlineUsers className='w-5 h-5 min-w-10' />
                                    <MenuLabel>Bordereaux de livraison</MenuLabel>
                                </a>
                            </div>
                        </details>
                    </div>

                    {/* Permission d'absence */}
                    <div className="border-b border-slate-200">
                        <details className="text-sm text-gray-900">
                            <SummaryTitle label="Permission d'absence" short="Pe" />
                            <div className="!px-0 text-sm space-y-3 pb-2">
                                <a href="#" className={linkClass(16)} onClick={() => setActivePage(16)}
                                    onMouseEnter={(e) => handleMouseEnter(e, "Demande d'absence")} onMouseLeave={handleMouseLeave}>
                                    <HiOutlineDocumentText className='w-5 h-5 min-w-10' />
                                    <MenuLabel>Demande d'absence</MenuLabel>
                                </a>
                                <a href="#" className={linkClass(17)} onClick={() => setActivePage(17)}
                                    onMouseEnter={(e) => handleMouseEnter(e, "Autorisation d'absence")} onMouseLeave={handleMouseLeave}>
                                    <HiOutlineCollection className='w-5 h-5 min-w-10' />
                                    <MenuLabel>Autorisation d'absence</MenuLabel>
                                </a>
                            </div>
                        </details>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Sidebar   