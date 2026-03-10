import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Profile = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Failed to log out', error);
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>{t('profile.title')}</h1>
            <div style={styles.card}>
                <div style={styles.avatarSection}>
                    {currentUser?.photoURL ? (
                        <img src={currentUser.photoURL} alt="Profile" style={styles.avatar} />
                    ) : (
                        <div style={{ ...styles.avatar, ...styles.avatarPlaceholder }}>
                            <UserIcon size={40} color="#fff" />
                        </div>
                    )}
                    <div style={styles.userInfo}>
                        <h2 style={styles.userName}>{currentUser?.displayName || 'User'}</h2>
                        <p style={styles.userEmail}>{currentUser?.email}</p>
                    </div>
                </div>

                <div style={styles.divider}></div>

                <div style={styles.actions}>
                    <button style={styles.logoutButton} onClick={handleLogout}>
                        <LogOut size={18} style={{ marginRight: '8px' }} /> {t('profile.signout')}
                    </button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        padding: '40px 20px',
        maxWidth: '600px',
        margin: '0 auto',
    },
    heading: {
        fontSize: '28px',
        color: 'var(--primary-color)',
        marginBottom: '30px',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: '16px',
        padding: '30px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        border: '1px solid #f0f0f0'
    },
    avatarSection: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '30px',
    },
    avatar: {
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        marginRight: '20px',
        objectFit: 'cover',
    },
    avatarPlaceholder: {
        backgroundColor: 'var(--primary-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    userInfo: {
        display: 'flex',
        flexDirection: 'column',
    },
    userName: {
        fontSize: '22px',
        margin: '0 0 5px 0',
        color: 'var(--text-dark)',
    },
    userEmail: {
        fontSize: '15px',
        margin: 0,
        color: 'var(--text-light)',
    },
    divider: {
        height: '1px',
        backgroundColor: '#eee',
        margin: '20px 0',
    },
    actions: {
        display: 'flex',
        justifyContent: 'flex-start',
    },
    logoutButton: {
        display: 'flex',
        alignItems: 'center',
        padding: '10px 20px',
        backgroundColor: '#fef2f2',
        color: '#ef4444',
        border: '1px solid #fecaca',
        borderRadius: '8px',
        fontSize: '15px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    }
};

export default Profile;
