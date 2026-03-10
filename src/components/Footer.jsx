import React from 'react';

const Footer = () => {
    return (
        <footer style={styles.footer}>
            <div className="container" style={styles.container}>
                <div style={styles.column}>
                    <h3 style={styles.title}>DermaAI</h3>
                    <p style={styles.text}>
                        Intelligent Skin Disease Detection System<br />
                        AI-Powered Healthcare & Research
                    </p>
                </div>

                <div style={styles.column}>
                    <h4 style={styles.subtitle}>Project Details</h4>
                    <ul style={styles.list}>
                        <li>Final Year Academic Project 2026</li>
                        <li><strong>College:</strong> Sri Shanmugha College of Engineering and Technology</li>
                        <li><strong>Guide:</strong> Dr. G Nagarajan</li>
                    </ul>
                </div>

                <div style={styles.column}>
                    <h4 style={styles.subtitle}>Contact</h4>
                    <a href="mailto:contact@dermaai.com" style={styles.link}>
                        contact@dermaai.com
                    </a>
                    <p style={styles.text}>
                        Sankari, India
                    </p>
                </div>
            </div>

            <div style={styles.bottomBar}>
                <p>&copy; 2026 DermaAI. All rights reserved. For academic and research purposes only.</p>
            </div>
        </footer>
    );
};

const styles = {
    footer: {
        backgroundColor: 'var(--primary-color)',
        color: 'var(--secondary-color)',
        paddingTop: '60px',
        marginTop: 'auto'
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '30px',
        paddingBottom: '40px'
    },
    column: {
        flex: '1',
        minWidth: '250px'
    },
    title: {
        color: 'var(--secondary-color)',
        fontSize: '1.8rem',
        marginBottom: '15px'
    },
    subtitle: {
        color: 'rgba(255, 255, 255, 0.9)',
        fontSize: '1.2rem',
        marginBottom: '15px',
        fontWeight: '500'
    },
    text: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: '0.95rem',
        lineHeight: '1.8'
    },
    list: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: '0.95rem',
        lineHeight: '2.2',
        padding: 0
    },
    link: {
        color: 'var(--accent-color)',
        fontSize: '0.95rem',
        textDecoration: 'none',
        display: 'block',
        marginBottom: '10px',
        transition: 'var(--transition)'
    },
    bottomBar: {
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        textAlign: 'center',
        padding: '20px 0',
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: '0.9rem'
    }
};

export default Footer;
