import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const { currentUser } = useAuth();
    const { t, i18n } = useTranslation();

    const handleLanguageChange = (e) => {
        i18n.changeLanguage(e.target.value);
    };

    const publicLinks = [
        { name: t('navbar.about'), path: '/about' }
    ];

    const privateLinks = [
        { name: t('navbar.home'), path: '/' },
        { name: t('navbar.history'), path: '/history' },
        { name: t('navbar.predict'), path: '/predict' }
    ];

    const navLinks = currentUser ? [...privateLinks, ...publicLinks] : publicLinks;

    return (
        <header className="bg-white shadow-sm fixed top-0 w-full z-50">
            <div className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto w-full">
                <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
                    <Activity size={32} className="text-[#0ea5a4]" />
                    <span className="text-xl font-bold text-[#0ea5a4] tracking-tight">AI Assisted Diagnostic Support System</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-base font-medium transition-colors hover:text-[#0ea5a4] ${location.pathname === link.path ? 'text-[#0ea5a4]' : 'text-slate-600'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <div className="flex items-center gap-2 ml-4">
                        <span className="text-sm font-medium text-slate-600">Language</span>
                        <select
                            className="px-3 py-1.5 rounded-md border border-slate-200 bg-slate-50 text-slate-800 text-sm outline-none cursor-pointer focus:border-[#0ea5a4]"
                            value={i18n.language}
                            onChange={handleLanguageChange}
                        >
                            <option value="en">English</option>
                            <option value="ta">Tamil</option>
                        </select>
                    </div>

                    {currentUser ? (
                        <Link
                            to="/profile"
                            className={`flex items-center gap-2 ml-4 font-medium transition-colors hover:text-[#0ea5a4] ${location.pathname === '/profile' ? 'text-[#0ea5a4]' : 'text-slate-600'
                                }`}
                        >
                            Profile
                            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-slate-200 flex items-center justify-center bg-[#0ea5a4]">
                                {currentUser.photoURL ? (
                                    <img src={currentUser.photoURL} alt="User" className="w-full h-full object-cover" />
                                ) : (
                                    <User size={18} color="#fff" />
                                )}
                            </div>
                        </Link>
                    ) : (
                        <Link to="/login" className="ml-4 px-6 py-2.5 bg-[#0ea5a4] text-white rounded-lg font-semibold hover:bg-[#0c8e8d] transition-colors shadow-sm">
                            {t('navbar.login')}
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
