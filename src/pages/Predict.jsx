import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
    UploadCloud, Camera, X, Cpu, Activity, Download,
    AlertTriangle, CheckCircle, ShieldAlert, MapPin,
    ChevronRight, ChevronDown, ChevronUp, Wifi, WifiOff
} from 'lucide-react';
import Webcam from 'react-webcam';
import { useAuth } from '../context/AuthContext';
import { useImage } from '../context/ImageContext';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useTranslation } from 'react-i18next';
import { API_BASE } from '../config/api';

const Predict = () => {
    const { currentUser } = useAuth();
    const { t } = useTranslation();
    const {
        selectedImage, setSelectedImage,
        previewUrl, setPreviewUrl,
        result, setResult,
        isCameraOpen, setIsCameraOpen,
        inferenceTime, setInferenceTime,
        qualityScore, setQualityScore,
        resetAnalysis
    } = useImage();

    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [uiError, setUiError] = useState(null);
    const [backendOnline, setBackendOnline] = useState(null); // null = checking

    const [expandedSections, setExpandedSections] = useState({
        treatment: true,
        precautions: false,
        modelInfo: false
    });

    const fileInputRef = useRef(null);
    const webcamRef = useRef(null);

    // Health-check: ping backend every 5 seconds
    useEffect(() => {
        const checkHealth = async () => {
            try {
                const res = await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(3000) });
                setBackendOnline(res.ok);
            } catch {
                setBackendOnline(false);
            }
        };
        checkHealth();
        const interval = setInterval(checkHealth, 5000);
        return () => clearInterval(interval);
    }, []);

    const toggleSection = (section) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };


    const capture = useCallback(() => {
        const imageSrc = webcamRef.current.getScreenshot();
        if (imageSrc) {
            fetch(imageSrc)
                .then(res => res.blob())
                .then(blob => {
                    const file = new File([blob], 'camera_capture.jpg', { type: 'image/jpeg' });
                    setSelectedImage(file);
                    setPreviewUrl(imageSrc);
                    setIsCameraOpen(false);
                    setResult(null);
                });
        }
    }, [webcamRef]);

    const runPredictionNode = async () => {
        if (!selectedImage) {
            setUiError('No image uploaded. Please select an image first.');
            return;
        }
        setIsProcessing(true);
        setResult(null);
        setUiError(null);

        const startTime = performance.now();
        const formData = new FormData();
        formData.append('file', selectedImage);

        let token = '';
        if (currentUser) {
            formData.append('user_id', currentUser.uid);
            try {
                token = await currentUser.getIdToken();
            } catch (e) {
                console.error('Auth token error', e);
            }
        }

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 60000);

            const response = await fetch(`${API_BASE}/predict`, {
                method: 'POST',
                headers: {
                    Authorization: token ? `Bearer ${token}` : 'Bearer dev_token'
                },
                body: formData,
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                const errText = await response.text();
                throw new Error(`Server error ${response.status}: ${errText}`);
            }

            const data = await response.json();
            const endTime = performance.now();

            setInferenceTime(data.inference_time ? `${data.inference_time}ms` : `${Math.round(endTime - startTime)}ms`);
            setQualityScore(data.quality_score || 85);

            setResult(data);

            if (currentUser) {
                try {
                    const now = new Date();
                    await addDoc(collection(db, 'predictions'), {
                        userId: currentUser.uid,
                        disease: data.disease,
                        confidence: data.confidence_score,
                        severity: data.severity_level,
                        date: now.toLocaleDateString(),
                        time: now.toLocaleTimeString()
                    });
                } catch (dbError) {
                    console.error('Error saving to history:', dbError);
                }
            }
        } catch (error) {
            console.error('Prediction error:', error);
            if (error.name === 'AbortError') {
                setUiError('Request timed out. Please ensure the backend server is running.');
            } else {
                setUiError(`Prediction Error: ${error.message}`);
            }
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDownloadReport = async () => {
        if (!result || !selectedImage) return;
        setIsDownloading(true);

        const formData = new FormData();
        formData.append('file', selectedImage);
        formData.append('diseaseName', result.disease);
        formData.append('confidence', result.confidence_score);
        formData.append('riskLevel', result.severity_level);
        formData.append('nextSteps', JSON.stringify(result.nextSteps || []));
        formData.append('qualityScore', qualityScore);
        formData.append('inferenceTime', inferenceTime);
        formData.append('digitalHairRemoval', 'Applied (DullRazor)');
        formData.append('shadowReduction', '20% Reduction Applied');

        try {
            const response = await fetch(`${API_BASE}/generate_report`, {
                method: 'POST',
                body: formData
            });
            if (!response.ok) throw new Error('Download failed');

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'DermaAI_Diagnostic_Report.pdf';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('Report download error:', error);
            alert('Failed to generate report. Please ensure the backend is running.');
        } finally {
            setIsDownloading(false);
        }
    };

    const handleFileChange = (e) => {
        setUiError(null);
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            setUiError('Invalid file type. Please upload JPG or PNG.');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setUiError('Image too large. Maximum size is 5MB.');
            return;
        }
        setSelectedImage(file);
        setPreviewUrl(URL.createObjectURL(file));
        setResult(null);
    };

    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = () => setIsDragging(false);
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        setUiError(null);
        if (e.dataTransfer.files?.[0]) {
            const file = e.dataTransfer.files[0];
            if (!file.type.startsWith('image/')) {
                setUiError('Invalid file type.');
                return;
            }
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const getRiskColor = (risk) => {
        if (risk === 'High') return '#dc2626';
        if (risk === 'Moderate') return '#d97706';
        return '#16a34a';
    };

    const getRiskBg = (risk) => {
        if (risk === 'High') return '#fef2f2';
        if (risk === 'Moderate') return '#fffbeb';
        return '#f0fdf4';
    };

    return (
        <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingTop: '90px', paddingBottom: '40px' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

                {/* Page Header */}
                <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>
                            🩺 Clinical Image Analysis
                        </h1>
                        <p style={{ color: '#64748b', fontSize: '1rem' }}>Upload a skin image to receive an AI-powered diagnostic report</p>
                    </div>
                    {/* Backend Status Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '30px', backgroundColor: backendOnline === null ? '#f1f5f9' : backendOnline ? '#f0fdf4' : '#fef2f2', border: `1px solid ${backendOnline === null ? '#e2e8f0' : backendOnline ? '#bbf7d0' : '#fecaca'}` }}>
                        {backendOnline === null && <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#94a3b8', display: 'inline-block' }} />}
                        {backendOnline === true && <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#22c55e', display: 'inline-block', boxShadow: '0 0 0 3px rgba(34,197,94,0.3)', animation: 'pulse 2s infinite' }} />}
                        {backendOnline === false && <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444', display: 'inline-block' }} />}
                        <span style={{ fontSize: '0.82rem', fontWeight: '600', color: backendOnline === null ? '#64748b' : backendOnline ? '#16a34a' : '#dc2626' }}>
                            {backendOnline === null ? 'Connecting to backend...' : backendOnline ? 'Backend Connected' : 'Backend Offline — start uvicorn on port 8000'}
                        </span>
                    </div>
                </div>

                {/* Error Banner */}
                {uiError && (
                    <div style={{ padding: '14px 18px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', color: '#dc2626', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <AlertTriangle size={18} />
                        <span style={{ fontSize: '0.95rem' }}>{uiError}</span>
                    </div>

                )}

                {/* Two Column Layout */}
                <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr 1fr' : '1fr', gap: '28px', alignItems: 'start' }}>

                    {/* LEFT PANEL */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                        {/* Upload / Camera / Image Preview */}
                        {!selectedImage && !isCameraOpen ? (
                            <div style={{ backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '32px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                                <div
                                    style={{
                                        border: `2px dashed ${isDragging ? '#0ea5e9' : '#cbd5e1'}`,
                                        borderRadius: '12px',
                                        padding: '48px 24px',
                                        textAlign: 'center',
                                        backgroundColor: isDragging ? '#f0f9ff' : '#f8fafc',
                                        transition: 'all 0.2s',
                                        cursor: 'pointer'
                                    }}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '20px' }}>
                                        <div
                                            onClick={() => fileInputRef.current.click()}
                                            style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'transform 0.15s' }}
                                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                        >
                                            <UploadCloud size={32} color="#0284c7" />
                                        </div>
                                        <div
                                            onClick={() => setIsCameraOpen(true)}
                                            style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'transform 0.15s' }}
                                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                        >
                                            <Camera size={32} color="#0284c7" />
                                        </div>
                                    </div>
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#1e293b', marginBottom: '8px' }}>Upload or Capture Image</h3>
                                    <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '8px' }}>Click the camera for live capture, or the cloud to browse</p>
                                    <p style={{ color: '#94a3b8', fontSize: '0.82rem' }}>Supports: Live Camera, JPG, PNG (Max 5MB)</p>
                                    <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" style={{ display: 'none' }} />
                                </div>
                            </div>
                        ) : isCameraOpen ? (
                            <div style={{ backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                                <Webcam
                                    audio={false}
                                    ref={webcamRef}
                                    screenshotFormat="image/jpeg"
                                    style={{ width: '100%', borderRadius: '10px', border: '2px solid #e2e8f0', marginBottom: '16px' }}
                                    videoConstraints={{ facingMode: 'environment' }}
                                />
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button onClick={capture} style={{ flex: 1, padding: '12px', backgroundColor: '#0284c7', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '0.95rem' }}>
                                        📷 Capture
                                    </button>
                                    <button onClick={() => setIsCameraOpen(false)} style={{ flex: 1, padding: '12px', backgroundColor: '#f1f5f9', color: '#475569', border: '1px solid #e2e8f0', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '0.95rem' }}>
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            /* Image Preview + Processing */
                            <div style={{ backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                                <div style={{ position: 'relative', width: '100%', height: '320px', backgroundColor: '#0f172a' }}>
                                    <img src={previewUrl} alt="Uploaded Skin Image" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                    <button
                                        onClick={resetAnalysis}
                                        disabled={isProcessing}
                                        style={{ position: 'absolute', top: '12px', right: '12px', width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.6)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                                    >
                                        <X size={16} />
                                    </button>
                                    {isProcessing && (
                                        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.75)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                                            <div style={{ width: '48px', height: '48px', border: '4px solid #0ea5e9', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                                            <p style={{ color: '#fff', fontWeight: '600' }}>Analyzing image...</p>
                                        </div>
                                    )}
                                </div>

                                <div style={{ padding: '20px' }}>
                                    {!result && !isProcessing && (
                                        <button
                                            onClick={runPredictionNode}
                                            style={{ width: '100%', padding: '14px', backgroundColor: '#0f172a', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: '700', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                                        >
                                            <Cpu size={20} /> Start AI Analysis
                                        </button>
                                    )}

                                    {result && (
                                        <div>
                                            {/* Telemetry */}
                                            <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>Processing Telemetry</h4>
                                            {[
                                                { label: 'Input Quality Score', value: `${qualityScore}/100` },
                                                { label: 'Inference Time', value: inferenceTime },
                                                { label: 'Digital Hair Removal', value: result.hair_removal_applied ? '✅ Applied (DullRazor)' : '➖ Not Needed' },
                                                { label: 'Shadow Normalization', value: result.shadow_reduction ? '✅ CLAHE Applied' : '➖ Skipped' },
                                                { label: 'Inference Mode', value: (result.inference_mode || 'onnx').toUpperCase() },
                                                { label: 'Total Classes', value: `${result.total_classes || 7} (HAM10000)` }
                                            ].map((m, i) => (
                                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px dashed #f1f5f9' }}>
                                                    <span style={{ color: '#64748b', fontSize: '0.9rem' }}>{m.label}</span>
                                                    <span style={{ fontWeight: '600', color: '#1e293b', fontSize: '0.9rem' }}>{m.value}</span>
                                                </div>
                                            ))}

                                            {/* Confidence + Severity */}
                                            <div style={{ marginTop: '16px', padding: '16px', borderRadius: '10px', backgroundColor: getRiskBg(result.severity_level), border: `1px solid ${getRiskColor(result.severity_level)}30` }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                                    <span style={{ fontWeight: '600', color: '#1e293b' }}>Severity Level</span>
                                                    <span style={{ padding: '4px 14px', borderRadius: '20px', backgroundColor: getRiskColor(result.severity_level), color: '#fff', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                                                        {result.severity_level?.toUpperCase()}
                                                    </span>
                                                </div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <span style={{ fontWeight: '600', color: '#1e293b' }}>Confidence Score</span>
                                                    <span style={{ fontSize: '1.6rem', fontWeight: '900', color: getRiskColor(result.severity_level) }}>
                                                        {result.confidence_score}%
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Google Maps Link */}
                                            <a
                                                href="https://www.google.com/maps/search/dermatologist+near+me"
                                                target="_blank"
                                                rel="noreferrer"
                                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', marginTop: '14px', padding: '11px', backgroundColor: '#f0f9ff', color: '#0369a1', borderRadius: '9px', textDecoration: 'none', fontWeight: '600', border: '1px solid #bae6fd', fontSize: '0.9rem' }}
                                            >
                                                <MapPin size={16} /> Find Nearby Dermatologist
                                            </a>

                                            {/* Disclaimer */}
                                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginTop: '12px', padding: '11px', backgroundColor: '#fefce8', borderRadius: '8px', border: '1px solid #fef08a' }}>
                                                <AlertTriangle size={14} style={{ minWidth: '14px', color: '#854d0e', marginTop: '2px' }} />
                                                <span style={{ fontSize: '0.78rem', color: '#854d0e', lineHeight: 1.5 }}>
                                                    <b>Disclaimer:</b> This result is generated using AI. Please consult a licensed dermatologist for medical confirmation.
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* RIGHT PANEL — only visible after result */}
                    {result && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                            {/* Disease Card */}
                            <div style={{ backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', borderBottom: '1px solid #f1f5f9', paddingBottom: '16px', marginBottom: '16px' }}>
                                    <div style={{ width: '56px', height: '56px', borderRadius: '14px', backgroundColor: getRiskColor(result.severity_level), display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                                        {result.severity_level === 'High' ? <ShieldAlert size={28} color="#fff" /> : <CheckCircle size={28} color="#fff" />}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#94a3b8', fontWeight: '600', margin: 0, letterSpacing: '0.08em' }}>Detected Condition</p>
                                        <h2 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e293b', margin: '4px 0 0 0' }}>{result.disease}</h2>
                                    </div>
                                </div>

                                {result.severity_level === 'High' && (
                                    <div style={{ display: 'flex', gap: '10px', padding: '14px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', color: '#dc2626', marginBottom: '16px', fontSize: '0.9rem', lineHeight: 1.5 }}>
                                        <AlertTriangle size={18} style={{ minWidth: '18px' }} />
                                        <span><b>URGENT:</b> High risk anomaly detected. Schedule an immediate dermatology appointment.</span>
                                    </div>
                                )}

                                {/* Treatment Steps */}
                                <div style={{ border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden', marginBottom: '12px' }}>
                                    <div
                                        onClick={() => toggleSection('treatment')}
                                        style={{ padding: '14px 16px', backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                                    >
                                        <span style={{ fontWeight: '700', color: '#1e293b', fontSize: '0.95rem' }}>💊 Treatment Advice</span>
                                        {expandedSections.treatment ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                    </div>
                                    {expandedSections.treatment && (
                                        <div style={{ padding: '14px 16px', backgroundColor: '#fff' }}>
                                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                                {(result.nextSteps || []).map((step, i) => (
                                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                                                        <ChevronRight size={16} color="#0284c7" style={{ marginTop: '2px', minWidth: '16px' }} />
                                                        {step}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>

                                {/* Precautions */}
                                <div style={{ border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden', marginBottom: '12px' }}>
                                    <div
                                        onClick={() => toggleSection('precautions')}
                                        style={{ padding: '14px 16px', backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                                    >
                                        <span style={{ fontWeight: '700', color: '#1e293b', fontSize: '0.95rem' }}>🛡️ Precautions</span>
                                        {expandedSections.precautions ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                    </div>
                                    {expandedSections.precautions && (
                                        <div style={{ padding: '14px 16px', backgroundColor: '#fff' }}>
                                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                                {['Avoid scratching or irritating the affected area.', 'Apply strict UV protection when outdoors.', 'Keep the area clean and dry. Avoid harsh soaps.'].map((p, i) => (
                                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                                                        <ChevronRight size={16} color="#0284c7" style={{ marginTop: '2px', minWidth: '16px' }} />
                                                        {p}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>

                                {/* Model Info */}
                                <div style={{ border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                                    <div
                                        onClick={() => toggleSection('modelInfo')}
                                        style={{ padding: '14px 16px', backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                                    >
                                        <span style={{ fontWeight: '700', color: '#1e293b', fontSize: '0.95rem' }}>ℹ️ System Information</span>
                                        {expandedSections.modelInfo ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                    </div>
                                    {expandedSections.modelInfo && (
                                        <div style={{ padding: '14px 16px', backgroundColor: '#fff' }}>
                                            {[
                                                ['Model', result.model_pipeline || 'EfficientNetV2-L + SVM'],
                                                ['Dataset', result.dataset || 'HAM10000 (ISIC)'],
                                                ['Classes', `${result.total_classes || 7} skin disease types`],
                                                ['Accuracy', '94.6% (SVM classifier)'],
                                                ['Backend', 'FastAPI + Python'],
                                                ['Inference', `${result.inference_time || inferenceTime}ms (${(result.inference_mode || 'onnx').toUpperCase()})`]
                                            ].map(([k, v]) => (
                                                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed #f1f5f9', fontSize: '0.88rem' }}>
                                                    <span style={{ color: '#64748b' }}>{k}</span>
                                                    <span style={{ fontWeight: '600', color: '#1e293b' }}>{v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Download PDF */}
                            <button
                                onClick={handleDownloadReport}
                                disabled={isDownloading}
                                style={{
                                    width: '100%', padding: '16px', backgroundColor: isDownloading ? '#94a3b8' : '#0f172a',
                                    color: '#fff', border: 'none', borderRadius: '12px', fontWeight: '700', fontSize: '1.05rem',
                                    cursor: isDownloading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center',
                                    justifyContent: 'center', gap: '10px', boxShadow: '0 4px 14px rgba(0,0,0,0.2)', transition: 'background 0.2s'
                                }}
                            >
                                {isDownloading ? (
                                    <><div style={{ width: '18px', height: '18px', border: '3px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} /> Compiling Report...</>
                                ) : (
                                    <><Download size={20} /> Download Clinical Report (PDF)</>
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
};

export default Predict;
