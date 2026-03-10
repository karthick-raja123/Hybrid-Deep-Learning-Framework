import React from 'react';
import { Network, Cpu, Server, Database, ArrowRight, Lightbulb } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const About = () => {
    const { t } = useTranslation();

    return (
        <div className="about-page animate-fade-in" style={styles.page}>
            <div className="container" style={styles.container}>
                <div style={styles.header}>
                    <div style={styles.badgeLabel}>{t('about.badge')}</div>
                    <h1 style={styles.title}>{t('about.title')}</h1>
                    <p style={styles.subtitle}>
                        {t('about.subtitle')}
                    </p>
                    <div style={styles.authorsGrid}>
                        <p style={styles.authorText}><strong>Authors:</strong> G.Gokulnathan, Y.Karthick Raja, Y.Manimegalai, P.Obulaxmi, G.Nagarajan, M.Sakthivel</p>
                        <p style={styles.instituteText}>Department of Artificial Intelligence and Data Science,<br />Sri Shanmugha College of Engineering and Technology, Salem, India</p>
                    </div>
                </div>

                <div style={styles.content}>
                    <div className="card" style={styles.mainCard}>
                        <h2 style={styles.sectionTitle}>{t('about.abstract_title')}</h2>
                        <p style={styles.paragraph}>
                            Skin diseases are prevalent health issues globally, but clinical diagnosis remains challenging due to visual similarities. This system presents a Hybrid Deep Learning Framework to detect Human Skin Diseases, focusing on high precision and reduced computational complexity. It undergoes preprocessing (median filtering and morphological hair removal), followed by high-level feature extraction using <strong>EfficientNetV2-L</strong>. Rather than applying traditional CNN softmax classifiers, deep feature vectors (1280-dimensional) are classified using a <strong>Support Vector Machine (SVM)</strong> with an RBF kernel to better separate visually similar diseases, minimizing overfitting. The model is optimized with <strong>ONNX Runtime</strong> for real-time clinical inference, achieving <strong>94.6% accuracy</strong>.
                        </p>

                        <div style={styles.techGrid}>
                            <div style={styles.techBox}>
                                <div style={styles.techIcon}><Network color="var(--primary-color)" size={32} /></div>
                                <h4 style={styles.techBoxTitle}>EfficientNetV2-L</h4>
                                <p style={styles.techBoxText}>
                                    Acts as the primary feature extractor. Pre-trained on ImageNet and fine-tuned on the ISIC dataset, it extracts high-dimensional representations of skin lesions efficiently.
                                </p>
                            </div>

                            <div style={styles.techBox}>
                                <div style={styles.techIcon}><Database color="var(--primary-color)" size={32} /></div>
                                <h4 style={styles.techBoxTitle}>SVM Classification</h4>
                                <p style={styles.techBoxText}>
                                    Replaces the traditional softmax layer. The SVM maps extracted feature vectors into a higher dimensional space to find the optimal hyperplane separating benign and malignant classes.
                                </p>
                            </div>

                            <div style={styles.techBox}>
                                <div style={styles.techIcon}><Cpu color="var(--primary-color)" size={32} /></div>
                                <h4 style={styles.techBoxTitle}>ONNX Runtime</h4>
                                <p style={styles.techBoxText}>
                                    The trained hybrid model is exported to Open Neural Network Exchange (ONNX) format, enabling hardware-accelerated, cross-platform inference with sub-2-second latency.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div style={styles.architectureSection}>
                        <h3 style={styles.archTitle}>Architecture Flow Diagram</h3>
                        <div className="card" style={styles.flowDiagram}>

                            <div style={styles.flowStep}>
                                <div style={styles.stepCircle} className="pulse">1</div>
                                <p style={styles.stepLabel}>Raw Image Input</p>
                            </div>

                            <ArrowRight size={24} color="#CBD5E0" style={styles.flowArrow} />

                            <div style={styles.flowStep}>
                                <div style={styles.stepCircle}>2</div>
                                <p style={styles.stepLabel}>Median Filter & Morphological Processing</p>
                            </div>

                            <ArrowRight size={24} color="#CBD5E0" style={styles.flowArrow} />

                            <div style={styles.flowStep}>
                                <div style={styles.stepCircle}>3</div>
                                <p style={styles.stepLabel}>EfficientNetV2-L Feature Extractor</p>
                            </div>

                            <ArrowRight size={24} color="#CBD5E0" style={styles.flowArrow} />

                            <div style={styles.flowStep}>
                                <div style={styles.stepCircle}>4</div>
                                <p style={styles.stepLabel}>SVM Classification (RBF Kernel)</p>
                            </div>

                            <ArrowRight size={24} color="#CBD5E0" style={styles.flowArrow} />

                            <div style={styles.flowStep}>
                                <div style={{ ...styles.stepCircle, backgroundColor: 'var(--accent-color)', color: 'white' }}>5</div>
                                <p style={styles.stepLabel}>Diagnosis & Risk Level</p>
                            </div>

                        </div>
                    </div>

                    <div style={styles.innovationSection}>
                        <div style={styles.innovationHeader}>
                            <Lightbulb size={32} color="#FFC107" />
                            <h3 style={styles.innovationTitle}>Research Highlight: Why Hybrid?</h3>
                        </div>
                        <p style={styles.paragraph}>
                            During our research, we observed that while deep networks like EfficientNet are incredible at learning hierarchical features from pixels, their dense classification layers can sometimes overfit on highly imbalanced datasets like skin lesions (where benign images vastly outnumber malignant ones).
                            <br /><br />
                            By freezing the network and passing the flattened feature vectors into a properly tuned Support Vector Machine using an RBF (Radial Basis Function) kernel, we achieved a significant <strong>4.2% increase in precision</strong> compared to the baseline softmax approach, reducing false positives in critical melanoma detection.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    page: {
        padding: '120px 0 100px 0',
        backgroundColor: 'var(--background-light)',
        minHeight: 'calc(100vh - 80px)'
    },
    header: {
        textAlign: 'center',
        marginBottom: '60px'
    },
    badgeLabel: {
        display: 'inline-block',
        padding: '8px 16px',
        backgroundColor: 'var(--accent-light)',
        color: 'var(--accent-hover)',
        borderRadius: '30px',
        fontWeight: '600',
        fontSize: '0.9rem',
        marginBottom: '20px',
        letterSpacing: '0.5px'
    },
    title: {
        fontSize: '3rem',
        marginBottom: '20px',
        color: 'var(--primary-color)'
    },
    subtitle: {
        fontSize: '1.25rem',
        color: 'var(--text-secondary)',
        maxWidth: '700px',
        margin: '0 auto',
        lineHeight: '1.8'
    },
    content: {
        maxWidth: '1000px',
        margin: '0 auto'
    },
    mainCard: {
        padding: '50px',
        marginBottom: '60px',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-md)',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.7) 100%)'
    },
    sectionTitle: {
        fontSize: '2.2rem',
        marginBottom: '25px',
        textAlign: 'center',
        color: 'var(--primary-color)'
    },
    paragraph: {
        fontSize: '1.1rem',
        color: 'var(--text-secondary)',
        lineHeight: '1.8',
        marginBottom: '50px',
        textAlign: 'center'
    },
    techGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '30px'
    },
    techBox: {
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: 'var(--border-radius-md)',
        border: '1px solid var(--border-color)',
        transition: 'var(--transition)',
        boxShadow: 'var(--shadow-sm)'
    },
    techIcon: {
        width: '64px',
        height: '64px',
        backgroundColor: 'var(--background-light)',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: 'none',
        border: '1px solid var(--border-color)',
        marginBottom: '24px'
    },
    techBoxTitle: {
        fontSize: '1.3rem',
        marginBottom: '15px',
        color: 'var(--primary-color)'
    },
    techBoxText: {
        fontSize: '1rem',
        color: 'var(--text-secondary)',
        lineHeight: '1.7'
    },
    architectureSection: {
        marginBottom: '60px'
    },
    archTitle: {
        fontSize: '2.2rem',
        color: 'var(--primary-color)',
        marginBottom: '35px',
        textAlign: 'center'
    },
    flowDiagram: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '50px 40px',
        backgroundColor: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(10px)',
        overflowX: 'auto',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-lg)',
        boxShadow: 'var(--shadow-sm)'
    },
    flowStep: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        minWidth: '130px',
        textAlign: 'center'
    },
    stepCircle: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: 'rgba(11, 25, 44, 0.05)',
        color: 'var(--primary-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.3rem',
        fontWeight: '700',
        border: '2px solid rgba(11, 25, 44, 0.1)',
        boxShadow: 'none'
    },
    stepLabel: {
        fontSize: '0.95rem',
        fontWeight: '600',
        color: 'var(--text-primary)'
    },
    flowArrow: {
        flexShrink: 0,
        opacity: 0.5
    },
    innovationSection: {
        backgroundColor: 'var(--primary-color)',
        borderRadius: 'var(--border-radius-lg)',
        padding: '50px',
        boxShadow: 'var(--shadow-lg)'
    },
    innovationHeader: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '15px',
        marginBottom: '30px'
    },
    innovationTitle: {
        fontSize: '2rem',
        color: 'white',
        margin: 0
    },
    researchParagraph: {
        fontSize: '1.15rem',
        color: 'rgba(255,255,255,0.8)',
        lineHeight: '1.8',
        textAlign: 'center',
        maxWidth: '800px',
        margin: '0 auto'
    },
    authorsGrid: {
        marginTop: '30px',
        padding: '20px',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderRadius: 'var(--border-radius-md)',
        display: 'inline-block',
        textAlign: 'center',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-sm)'
    },
    authorText: {
        fontSize: '1.1rem',
        color: 'var(--primary-color)',
        marginBottom: '10px'
    },
    instituteText: {
        fontSize: '0.95rem',
        color: 'var(--text-secondary)',
        lineHeight: '1.5'
    }
};

export default About;
