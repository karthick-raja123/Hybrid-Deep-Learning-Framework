import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            "navbar": {
                "about": "About Project",
                "home": "Home",
                "history": "History",
                "predict": "Analyze Image",
                "login": "Login"
            },
            "predict": {
                "title": "Clinical Image Analysis",
                "upload_title": "Upload or Capture Image",
                "upload_desc": "Click the camera for live capture, or the cloud to browse",
                "upload_hint": "Supports: Live Camera, JPG, PNG (Max 5MB)",
                "capture_btn": "Capture Skin Lesion",
                "cancel_btn": "Cancel",
                "processing": "Your image is processing, please wait...",
                "start_btn": "Start AI Analysis Pipeline",
                "telemetry": "Analysis Telemetry",
                "quality": "Input Quality Score:",
                "time": "Inference Time:",
                "hair": "Digital Hair Removal:",
                "shadow": "Light/Shadow Correction:",
                "applied": "Applied (DullRazor)",
                "reduced": "20% Reduction Applied",
                "severity": "Severity Level:",
                "confidence": "Confidence Score (out of 100):",
                "disclaimer": "This result is generated using AI. Please consult a dermatologist for medical confirmation.",
                "treatment": "Treatment Advice & Next Steps",
                "precautions": "General Precautions",
                "download": "Download Clinical Report",
                "compiling": "Compiling PDF..."
            },
            "history": {
                "title": "Clinical Diagnostic History",
                "subtitle": "Review your previously generated diagnostic reports and confidence metrics.",
                "empty": "No records found",
                "empty_desc": "You haven't performed any skin disease analyses yet.",
                "th_date": "Date & Time",
                "th_result": "Diagnostic Result",
                "th_conf": "Confidence",
                "th_sev": "Severity Level",
                "th_action": "Action",
                "print": "Print PDF"
            },
            "profile": {
                "title": "Your Profile",
                "signout": "Sign Out"
            },
            "login": {
                "title": "DermaAI Diagnostic System",
                "subtitle": "Sign in to access your clinical skin analysis history and detailed diagnostic reports.",
                "signin": "Sign in with Google",
                "secure": "Secure, encrypted, and HIPAA compliant."
            },
            "home": {
                "badge": "Innovation in Healthcare",
                "title_1": "AI-Powered ",
                "title_2": "Skin Disease",
                "title_3": " Identification",
                "subtitle": "Upload a skin image and receive instant AI-based analysis. Our hybrid deep learning framework provides highly accurate and preliminary screening for dermatological conditions.",
                "upload_btn": "Upload Image",
                "learn_btn": "Learn More",
                "trust_1": "AI Powered",
                "trust_2": "Fast Diagnosis",
                "trust_3": "Secure & Private"
            },
            "about": {
                "badge": "Research & Innovation",
                "title": "Hybrid Deep Learning Framework for Human Skin Disease Identification",
                "subtitle": "with EfficientNetV2-L and SVM",
                "abstract_title": "Abstract & Overview"
            }
        }
    },
    ta: {
        translation: {
            "navbar": {
                "about": "திட்டத்தை பற்றி",
                "home": "முகப்பு",
                "history": "வரலாறு",
                "predict": "படத்தை பகுப்பாய்வு செய்",
                "login": "உள்நுழைக"
            },
            "predict": {
                "title": "மருத்துவ பட பகுப்பாய்வு",
                "upload_title": "படத்தை பதிவேற்றவும் அல்லது படம் எடுக்கவும்",
                "upload_desc": "நேரடி படப்பிடிப்பிற்கு கேமராவையும், அல்லது பிரவுஸ் செய்ய கிளவுட்டையும் கிளிக் செய்க",
                "upload_hint": "ஆதரவு: நேரடி கேமரா, JPG, PNG (அதிகபட்சம் 5MB)",
                "capture_btn": "தோல் புண்ணைப் படம் எடுக்கவும்",
                "cancel_btn": "ரத்துசெய்",
                "processing": "உங்கள் படம் செயலாக்கப்பட்டு வருகிறது, காத்திருக்கவும்...",
                "start_btn": "AI பகுப்பாய்வை தொடங்கு",
                "telemetry": "பகுப்பாய்வு அளவீடுகள்",
                "quality": "உள்ளீட்டு தர மதிப்பெண்:",
                "time": "உய்த்தறிதல் நேரம்:",
                "hair": "டிஜிட்டல் முடி அகற்றுதல்:",
                "shadow": "ஒளி/நிழல் திருத்தம்:",
                "applied": "பயன்படுத்தப்பட்டது (DullRazor)",
                "reduced": "20% குறைப்பு பயன்படுத்தப்பட்டது",
                "severity": "கடுமை நிலை:",
                "confidence": "நம்பிக்கை மதிப்பெண் (100க்கு):",
                "disclaimer": "இந்த முடிவு AI ஐ பயன்படுத்தி உருவாக்கப்பட்டது. மருத்துவ உறுதிப்படுத்தலுக்கு தயவுசெய்து ஒரு தோல் மருத்துவரை அணுகவும்.",
                "treatment": "சிகிச்சை ஆலோசனை & அடுத்த படிகள்",
                "precautions": "பொதுவான முன்னெச்சரிக்கைகள்",
                "download": "மருத்துவ அறிக்கையை பதிவிறக்கு",
                "compiling": "PDF தொகுக்கப்படுகிறது..."
            },
            "history": {
                "title": "மருத்துவ நோய் கண்டறிதல் வரலாறு",
                "subtitle": "முன்பு உருவாக்கப்பட்ட உங்கள் நோய் கண்டறிதல் அறிக்கைகள் மற்றும் நம்பிக்கை அளவீடுகளை மதிப்பாய்வு செய்யவும்.",
                "empty": "பதிவுகள் எதுவும் கிடைக்கவில்லை",
                "empty_desc": "நீங்கள் இன்னும் எந்த தோல் நோய் பகுப்பாய்வுகளையும் செய்யவில்லை.",
                "th_date": "தேதி & நேரம்",
                "th_result": "நோய் கண்டறிதல் முடிவு",
                "th_conf": "நம்பிக்கை",
                "th_sev": "கடுமை நிலை",
                "th_action": "செயல்",
                "print": "PDF அச்சிடு"
            },
            "profile": {
                "title": "உங்கள் சுயவிவரம்",
                "signout": "வெளியேறு"
            },
            "login": {
                "title": "DermaAI நோய் கண்டறிதல் அமைப்பு",
                "subtitle": "உங்கள் மருத்துவ தோல் பகுப்பாய்வு வரலாறு மற்றும் விரிவான நோய் கண்டறிதல் அறிக்கைகளை அணுக உள்நுழைக.",
                "signin": "Google உடன் உள்நுழைக",
                "secure": "பாதுகாப்பானது, குறியாக்கப்பட்ட, மற்றும் HIPAA இணக்கமானது."
            },
            "home": {
                "badge": "சுகாதாரத்துறையில் புதுமை",
                "title_1": "AI மூலம் ",
                "title_2": "தோல் நோய்",
                "title_3": " கண்டறிதல்",
                "subtitle": "தோல் படத்தைப் பதிவேற்றி உடனடியாக AI அடிப்படையிலான பகுப்பாய்வைப் பெறுங்கள். எங்களது ஹைப்ரிட் டீப் லேர்னிங் கட்டமைப்பு மிகவும் துல்லியமான மற்றும் ஆரம்ப கட்ட தோல் நோய் திரையிடலை வழங்குகிறது.",
                "upload_btn": "படத்தைப் பதிவேற்றவும்",
                "learn_btn": "மேலும் அறிய",
                "trust_1": "AI மூலம் இயங்குகிறது",
                "trust_2": "விரைவான கண்டறிதல்",
                "trust_3": "பாதுகாப்பானது & தனிப்பட்டவை"
            },
            "about": {
                "badge": "ஆராய்ச்சி & புதுமை",
                "title": "மனித தோல் நோய் கண்டறிதலுக்கான ஹைப்ரிட் டீப் லேர்னிங் கட்டமைப்பு",
                "subtitle": "EfficientNetV2-L மற்றும் SVM உடன்",
                "abstract_title": "சுருக்கம் & மேலோட்டம்"
            }
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: "en", // default language
        fallbackLng: "en",
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
