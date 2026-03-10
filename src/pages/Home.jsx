import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Lock, Cpu, Activity, Layers, Droplet, Clock, CheckCircle, Database } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Home = () => {
    const { t } = useTranslation();

    const features = [
        { icon: <Droplet size={28} color="#0ea5a4" />, title: 'Pre-processing Pipeline', desc: 'Median filtering and morphological operations cleanly strip hair artifacts and normalize shadows.' },
        { icon: <Layers size={28} color="#0ea5a4" />, title: 'Data Normalization', desc: 'Advanced class-imbalance handling using CLAHE augmentation reduces model bias significantly.' },
        { icon: <Activity size={28} color="#0ea5a4" />, title: '94.6% Accuracy', desc: 'Hybrid EfficientNetV2-L + SVM architecture achieves 94.6% test accuracy on ISIC data.' },
        { icon: <Clock size={28} color="#0ea5a4" />, title: 'Real-Time Inference', desc: 'ONNX runtime optimization delivers hardware-agnostic inference in under 400ms.' },
        { icon: <ShieldCheck size={28} color="#0ea5a4" />, title: 'Secure Medical Reports', desc: 'Instant PDF generation with visual results, severity grades, and complete risk assessments.' },
    ];

    const techStack = [
        { name: 'Python', role: 'Core ML Engine' },
        { name: 'TensorFlow / Keras', role: 'Deep Learning Framework' },
        { name: 'Scikit-Learn (SVM)', role: 'Classification Algorithm' },
        { name: 'React + FastAPI', role: 'Vite Frontend & Python Backend' },
    ];

    return (
        <div style={{ fontFamily: "'Poppins', sans-serif" }}>

            {/* ── HERO SECTION ── */}
            <section style={{
                paddingTop: '110px', paddingBottom: '80px', background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f8fafc 100%)',
                position: 'relative', overflow: 'hidden'
            }}>
                {/* Background dot grid */}
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.4, zIndex: 0 }} />

                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>

                        {/* LEFT: Content */}
                        <div>
                            <div style={{ display: 'inline-flex', alignItems: 'center', padding: '8px 18px', backgroundColor: '#e0f7f7', color: '#0ea5a4', borderRadius: '30px', fontWeight: '600', fontSize: '0.85rem', marginBottom: '24px', letterSpacing: '0.04em' }}>
                                🩺 {t('home.badge') || 'Innovation in Healthcare'}
                            </div>
                            <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: '#0f172a', lineHeight: 1.15, marginBottom: '20px' }}>
                                {t('home.title_1') || 'AI-Powered'}
                                <span style={{ color: '#0ea5a4' }}> {t('home.title_2') || 'Skin Disease'} </span>
                                {t('home.title_3') || 'Identification'}
                            </h1>
                            <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: 1.75, marginBottom: '36px', maxWidth: '500px' }}>
                                {t('home.subtitle') || 'Upload a skin image and receive instant AI-based analysis using our hybrid deep learning framework designed for clinical-grade dermatological screening.'}
                            </p>
                            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
                                <Link to="/predict" style={{ padding: '14px 32px', backgroundColor: '#0ea5a4', color: '#fff', borderRadius: '10px', fontWeight: '700', fontSize: '1rem', textDecoration: 'none', boxShadow: '0 4px 14px rgba(14,165,164,0.35)', transition: 'transform 0.15s' }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                                >
                                    {t('home.upload_btn') || 'Upload Image'}
                                </Link>
                                <Link to="/about" style={{ padding: '14px 32px', backgroundColor: '#fff', color: '#0ea5a4', border: '2px solid #0ea5a4', borderRadius: '10px', fontWeight: '700', fontSize: '1rem', textDecoration: 'none', transition: 'background 0.15s' }}
                                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#f0fdfc'; }}
                                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#fff'; }}
                                >
                                    {t('home.learn_btn') || 'Learn More'}
                                </Link>
                            </div>
                            <div style={{ display: 'flex', gap: '28px', paddingTop: '24px', borderTop: '1px solid #e2e8f0', flexWrap: 'wrap' }}>
                                {[<><Cpu size={18} color="#0ea5a4" /> <span>{t('home.trust_1') || 'AI Powered'}</span></>,
                                <><Zap size={18} color="#0ea5a4" /> <span>{t('home.trust_2') || 'Fast Diagnosis'}</span></>,
                                <><Lock size={18} color="#0ea5a4" /> <span>{t('home.trust_3') || 'Secure & Private'}</span></>
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', fontSize: '0.9rem', color: '#1e293b' }}>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* RIGHT: Analytics Card */}
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                backgroundColor: '#0f172a', borderRadius: '20px', padding: '32px', width: '100%', maxWidth: '420px',
                                border: '1px solid #1e293b', boxShadow: '0 25px 60px rgba(15,23,42,0.4)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e293b', paddingBottom: '16px', marginBottom: '24px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <Activity size={26} color="#0ea5a4" />
                                        <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '1.1rem', margin: 0 }}>System Analytics</h3>
                                    </div>
                                    <div style={{ display: 'flex', gap: '6px' }}>
                                        {['#ef4444', '#eab308', '#22c55e'].map(c => (
                                            <div key={c} style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: c }} />
                                        ))}
                                    </div>
                                </div>

                                {[
                                    { label: 'Diagnostic Accuracy', value: '94.6%', pct: 94.6 },
                                    { label: 'AUC Score', value: '91.7%', pct: 91.7 },
                                    { label: 'Inference Latency', value: '120ms', pct: 12 },
                                ].map((metric, i) => (
                                    <div key={i} style={{ marginBottom: '20px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ color: '#94a3b8', fontSize: '0.88rem', fontWeight: '500' }}>{metric.label}</span>
                                            <span style={{ color: '#0ea5a4', fontWeight: '700', fontSize: '0.88rem' }}>{metric.value}</span>
                                        </div>
                                        <div style={{ width: '100%', height: '8px', backgroundColor: '#1e293b', borderRadius: '9999px', overflow: 'hidden' }}>
                                            <div style={{ width: `${metric.pct}%`, height: '100%', backgroundColor: '#0ea5a4', borderRadius: '9999px' }} />
                                        </div>
                                    </div>
                                ))}

                                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px', backgroundColor: '#1e293b', borderRadius: '12px', marginTop: '8px', border: '1px solid #334155' }}>
                                    <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: 'rgba(14,165,164,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Cpu size={20} color="#0ea5a4" />
                                    </div>
                                    <div>
                                        <p style={{ color: '#fff', fontWeight: '600', fontSize: '0.9rem', margin: 0 }}>AI Engine Active</p>
                                        <p style={{ color: '#64748b', fontSize: '0.78rem', margin: '2px 0 0 0' }}>Awaiting image upload...</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section style={{ padding: '100px 0', backgroundColor: '#fff' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px' }}>Precision Features</h2>
                        <p style={{ fontSize: '1.1rem', color: '#64748b', maxWidth: '520px', margin: '0 auto' }}>
                            Advanced pre-processing and highly optimized AI models for clinical-grade accuracy.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px' }}>
                        {features.map((f, i) => (
                            <div key={i} style={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '28px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)', transition: 'box-shadow 0.2s, transform 0.2s' }}
                                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.08)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                                onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateY(0)' }}
                            >
                                <div style={{ width: '56px', height: '56px', borderRadius: '14px', backgroundColor: '#e0f7f7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                                    {f.icon}
                                </div>
                                <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#1e293b', marginBottom: '10px' }}>{f.title}</h3>
                                <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.65 }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TECH STACK ── */}
            <section style={{ padding: '100px 0', backgroundColor: '#0ea5a4' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#fff', marginBottom: '16px' }}>Powerful Technology Stack</h2>
                            <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, marginBottom: '36px' }}>
                                Built on industry-standard ML frameworks and modern web technologies for scalable, research-grade performance.
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                {techStack.map((t, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '20px', backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
                                        <CheckCircle size={20} color="rgba(255,255,255,0.9)" style={{ marginTop: '2px', minWidth: '20px' }} />
                                        <div>
                                            <h4 style={{ color: '#fff', fontWeight: '700', fontSize: '0.95rem', margin: '0 0 4px 0' }}>{t.name}</h4>
                                            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.82rem', margin: 0 }}>{t.role}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '360px', margin: '0 auto' }}>
                            {[
                                { label: 'React (Vite)', bg: 'rgba(255,255,255,0.15)', color: '#fff' },
                                { label: 'FastAPI (Backend)', bg: '#fff', color: '#0ea5a4' },
                                { label: 'EfficientNetV2-L + SVM', bg: '#0f172a', color: '#fff' },
                            ].map((b, i) => (
                                <div key={i} style={{ padding: '22px 28px', borderRadius: '14px', backgroundColor: b.bg, color: b.color, fontWeight: '800', fontSize: '1.1rem', textAlign: 'center', border: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', transform: i === 1 ? 'scale(1.06)' : 'scale(1)' }}>
                                    {b.label}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
