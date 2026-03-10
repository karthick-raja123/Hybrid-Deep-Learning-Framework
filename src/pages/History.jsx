import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { Download, Clock, Activity, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const History = () => {
    const { currentUser } = useAuth();
    const { t } = useTranslation();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            if (!currentUser) return;

            try {
                const q = query(
                    collection(db, "predictions"),
                    where("userId", "==", currentUser.uid)
                );

                const querySnapshot = await getDocs(q);
                const historyData = [];
                querySnapshot.forEach((doc) => {
                    historyData.push({ id: doc.id, ...doc.data() });
                });

                // Sort by date descending
                historyData.sort((a, b) => new Date(b.date) - new Date(a.date));
                setHistory(historyData);
            } catch (error) {
                console.error("Error fetching history:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [currentUser]);

    if (loading) {
        return (
            <div style={styles.loadingContainer}>
                <Activity className="animate-pulse" size={40} color="var(--primary-color)" />
                <p style={{ marginTop: '15px' }}>Loading your clinical history...</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>{t('history.title')}</h1>
            <p style={styles.subtitle}>{t('history.subtitle')}</p>

            {history.length === 0 ? (
                <div style={styles.emptyState}>
                    <FileText size={48} color="#ccc" />
                    <h3>{t('history.empty')}</h3>
                    <p>{t('history.empty_desc')}</p>
                </div>
            ) : (
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeader}>
                                <th style={styles.th}>{t('history.th_date')}</th>
                                <th style={styles.th}>{t('history.th_result')}</th>
                                <th style={styles.th}>{t('history.th_conf')}</th>
                                <th style={styles.th}>{t('history.th_sev')}</th>
                                <th style={styles.th}>{t('history.th_action')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((record) => (
                                <tr key={record.id} style={styles.tr}>
                                    <td style={styles.td}>
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <Clock size={16} style={{ marginRight: '8px', color: 'var(--text-light)' }} />
                                            {new Date(record.date).toLocaleString()}
                                        </div>
                                    </td>
                                    <td style={{ ...styles.td, fontWeight: '600' }}>{record.disease}</td>
                                    <td style={styles.td}>{record.confidence}%</td>
                                    <td style={styles.td}>
                                        <span style={{
                                            ...styles.badge,
                                            backgroundColor: record.severity === 'High' ? '#fee2e2' : record.severity === 'Moderate' ? '#fef3c7' : '#dcfce7',
                                            color: record.severity === 'High' ? '#dc2626' : record.severity === 'Moderate' ? '#d97706' : '#16a34a',
                                        }}>
                                            {record.severity}
                                        </span>
                                    </td>
                                    <td style={styles.td}>
                                        <button style={styles.downloadBtn}>
                                            <Download size={16} style={{ marginRight: '5px' }} /> {t('history.print')}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        padding: '40px 20px',
        maxWidth: '1000px',
        margin: '0 auto',
    },
    loadingContainer: {
        height: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-light)'
    },
    heading: {
        fontSize: '28px',
        color: 'var(--primary-color)',
        marginBottom: '10px',
    },
    subtitle: {
        color: 'var(--text-light)',
        marginBottom: '30px',
    },
    emptyState: {
        textAlign: 'center',
        padding: '60px',
        backgroundColor: '#f9fafb',
        borderRadius: '16px',
        border: '1px dashed #d1d5db',
        color: 'var(--text-light)',
    },
    tableContainer: {
        backgroundColor: '#fff',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        border: '1px solid #f3f4f6'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    tableHeader: {
        backgroundColor: '#f9fafb',
        borderBottom: '1px solid #e5e7eb',
    },
    th: {
        padding: '16px',
        textAlign: 'left',
        fontSize: '14px',
        fontWeight: '600',
        color: '#4b5563',
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
    },
    tr: {
        borderBottom: '1px solid #e5e7eb',
        transition: 'background-color 0.15s ease',
        ':hover': {
            backgroundColor: '#f9fafb'
        }
    },
    td: {
        padding: '16px',
        fontSize: '15px',
        color: '#1f2937',
        verticalAlign: 'middle',
    },
    badge: {
        padding: '4px 10px',
        borderRadius: '9999px',
        fontSize: '13px',
        fontWeight: '600',
        display: 'inline-block'
    },
    downloadBtn: {
        display: 'flex',
        alignItems: 'center',
        padding: '8px 12px',
        backgroundColor: 'var(--primary-color)',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
        transition: 'opacity 0.2s',
    }
};

export default History;
