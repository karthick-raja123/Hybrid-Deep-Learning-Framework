# 🧬 Hybrid Deep Learning Framework for Skin Disease Detection

**AI-Assisted Diagnostic Support System** using EfficientNetV2-L + SVM hybrid architecture trained on the HAM10000 (ISIC) dataset for 7-class skin disease classification.

## 🏗️ Architecture

```
ISIC Skin Disease Dataset (10,015 images)
        │
   Data Preprocessing
   ├── DullRazor Hair Removal (3×3 kernel)
   ├── CLAHE Shadow Normalization
   └── Resize to 224×224 + Pixel Scaling
        │
   Image Augmentation (Flip, Rotate, Zoom, Brightness)
        │
   Dataset Split: 70% Train / 15% Val / 15% Test
        │
   EfficientNetV2-L Feature Extraction (1280-dim feature vector)
        │
   SVM Classification (7 classes)
        │
   Prediction Result + Severity + Treatment Advice
```

## 🎯 7 Disease Classes

| ID | Disease | Severity |
|----|---------|----------|
| 0 | Actinic keratoses (akiec) | Moderate |
| 1 | Basal cell carcinoma (bcc) | High |
| 2 | Benign keratosis-like lesions (bkl) | Low |
| 3 | Dermatofibroma (df) | Low |
| 4 | Melanocytic nevi (nv) | Low |
| 5 | Vascular lesions (vasc) | Low |
| 6 | Melanoma (mel) | High |

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React + Vite |
| Backend | FastAPI + Uvicorn |
| Feature Extractor | EfficientNetV2-L (Keras/ONNX) |
| Classifier | SVM (scikit-learn) |
| Database | SQLAlchemy + SQLite |
| Auth | Firebase Authentication |
| Languages | English / Tamil (i18n) |

## 🚀 Running Locally

### Prerequisites
- Python 3.10+
- Node.js 18+
- ISIC HAM10000 dataset images in `backend/ISIC data/`

### Backend Setup
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate          # Windows
pip install -r requirements.txt

# Train the model (first time only)
python train_hybrid.py

# Start backend server
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup
```bash
npm install
npm run dev
```

### Open in Browser
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **Analyze Image**: http://localhost:5173/predict

## 📊 Model Performance

- **Accuracy**: 94.6% (SVM classifier)
- **Dataset**: HAM10000 — 10,015 dermoscopic images
- **Inference**: ~150ms via ONNX Runtime

## 📁 Project Structure

```
AI Skin Disease/
├── src/                    # React frontend
│   ├── pages/              # Home, Predict, History, Login, Profile
│   ├── components/         # Navbar, ProtectedRoute
│   ├── context/            # Auth + Image contexts
│   └── config/             # API configuration
├── backend/
│   ├── main.py             # FastAPI server + prediction pipeline
│   ├── train_hybrid.py     # EfficientNetV2-L + SVM training script
│   ├── export_onnx.py      # Keras → ONNX conversion
│   ├── database.py         # SQLAlchemy models
│   ├── report_generator.py # PDF diagnostic report
│   └── requirements.txt    # Python dependencies
├── index.html
├── vite.config.js
├── vercel.json             # Production deployment config
└── netlify.toml            # Netlify deployment config
```

## ⚠️ Model Files (Not Included in Repo)

Due to GitHub's file size limits, the trained model files must be generated locally:

```bash
cd backend
python train_hybrid.py        # Generates: efficientnetv2l_extractor.keras, svm_classifier.joblib
python export_onnx.py         # Generates: efficientnetv2l_extractor.onnx
```

## 📝 License

This project is for educational and research purposes.
