import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Activity, LogIn } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGoogleLogin = async () => {
        try {
            setError('');
            setIsLoading(true);
            await login();
            navigate('/');
        } catch (err) {
            // For local development where Firebase isn't correctly configured yet, 
            // let's show an alert but mock login temporarily to allow UI testing.
            console.error(err);
            setError('Failed to log in with Google. Ensure Firebase config is valid.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.iconContainer}>
                    <Activity size={48} color="var(--primary-color)" />
                </div>
                <h1 style={styles.title}>{t('login.title')}</h1>
                <p style={styles.subtitle}>{t('login.subtitle')}</p>

                {error && <div style={styles.error}>{error}</div>}

                <button
                    onClick={handleGoogleLogin}
                    disabled={isLoading}
                    style={styles.googleButton}
                >
                    <img
                        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                        alt="Google logo"
                        style={styles.googleIcon}
                    />
                    {isLoading ? 'Signing In...' : t('login.signin')}
                </button>

                <div style={styles.secureNote}>
                    <ShieldCheck size={16} style={{ marginRight: '8px' }} />
                    <span>{t('login.secure')}</span>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: 'calc(100vh - 160px)',
        backgroundColor: 'var(--background-light)',
        padding: '20px'
    },
    card: {
        backgroundColor: '#ffffff',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
        maxWidth: '450px',
        width: '100%',
        textAlign: 'center',
        border: '1px solid #f0f0f0'
    },
    iconContainer: {
        background: 'rgba(15, 76, 129, 0.1)',
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 20px auto'
    },
    title: {
        color: 'var(--text-dark)',
        fontSize: '24px',
        fontWeight: '700',
        marginBottom: '10px'
    },
    subtitle: {
        color: 'var(--text-light)',
        marginBottom: '30px',
        fontSize: '15px',
        lineHeight: '1.5'
    },
    googleButton: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        padding: '12px 20px',
        backgroundColor: '#fff',
        color: '#3c4043',
        border: '1px solid #dadce0',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'background-color 0.2s, box-shadow 0.2s',
    },
    googleIcon: {
        width: '24px',
        height: '24px',
        marginRight: '12px'
    },
    secureNote: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '30px',
        color: 'var(--text-light)',
        fontSize: '13px',
        opacity: 0.8
    },
    error: {
        color: '#d32f2f',
        backgroundColor: '#ffebee',
        padding: '10px',
        borderRadius: '8px',
        marginBottom: '20px',
        fontSize: '14px'
    }
};

export default Login;
