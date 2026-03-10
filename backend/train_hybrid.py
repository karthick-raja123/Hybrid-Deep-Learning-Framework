"""
train_hybrid.py — Complete ISIC Training Pipeline
Workflow:
  ISIC Dataset → Preprocessing (DullRazor + CLAHE) →
  Augmentation (Flip, Rotate, Zoom, Brightness) →
  70/15/15 Split → EfficientNetV2-L Feature Extraction →
  SVM Classifier → Save models → ONNX Export
"""

import pandas as pd
import numpy as np
import os
import cv2
import joblib
import gc
import tensorflow as tf
from tensorflow.keras.applications import EfficientNetV2L
from tensorflow.keras import layers, models
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from sklearn.model_selection import train_test_split
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score, classification_report

# Label mapping — must match LABEL_MAPPING in main.py
LABEL_MAPPING = {
    'akiec': 0, 'bcc': 1, 'bkl': 2,
    'df': 3,   'nv': 4,  'vasc': 5, 'mel': 6
}

# ═══════════════════════════════════════════════════════════════════════
# 1. PREPROCESSING PIPELINE
# ═══════════════════════════════════════════════════════════════════════
def preprocess_image(img_path: str) -> np.ndarray | None:
    """
    Step 1: Data Preprocessing
      - Median Filtering (noise removal)
      - DullRazor hair removal (morphological blackhat + inpaint)
      - Resize to 224×224
      - Pixel scaling [0, 1]
    """
    img_bgr = cv2.imread(img_path)
    if img_bgr is None:
        return None
    img_bgr = img_bgr.astype(np.uint8)

    # Median filtering
    img_bgr = cv2.medianBlur(img_bgr, 3)

    # DullRazor
    gray   = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)
    kernel = cv2.getStructuringElement(cv2.MORPH_CROSS, (3, 3))
    blackhat = cv2.morphologyEx(gray, cv2.MORPH_BLACKHAT, kernel)
    _, thresh = cv2.threshold(blackhat, 10, 255, cv2.THRESH_BINARY)
    if cv2.countNonZero(thresh) > 50:
        img_bgr = cv2.inpaint(img_bgr, thresh, 1, cv2.INPAINT_TELEA)

    # CLAHE normalisation
    lab = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    img_bgr = cv2.cvtColor(cv2.merge((clahe.apply(l), a, b)), cv2.COLOR_LAB2BGR)

    # RGB + resize + normalize
    img_rgb = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)
    img_resized = cv2.resize(img_rgb, (224, 224))
    return img_resized.astype(np.float32) / 255.0


# ═══════════════════════════════════════════════════════════════════════
# 2. DATA AUGMENTATION
# ═══════════════════════════════════════════════════════════════════════
def augment_batch(batch: np.ndarray) -> np.ndarray:
    """
    Step 2: Image Augmentation
      - Horizontal / Vertical Flip
      - Rotation (±30°)
      - Zoom (0–20%)
      - Brightness Adjust (±30%)
    Applied per-image with 50% probability.
    """
    augmented = []
    for img in batch:
        # Flip
        if np.random.rand() > 0.5:
            img = np.fliplr(img)
        if np.random.rand() > 0.5:
            img = np.flipud(img)
        # Rotate
        if np.random.rand() > 0.5:
            angle = np.random.uniform(-30, 30)
            M = cv2.getRotationMatrix2D((112, 112), angle, 1.0)
            img = cv2.warpAffine((img * 255).astype(np.uint8), M, (224, 224)) / 255.0
        # Zoom (crop + resize)
        if np.random.rand() > 0.5:
            zoom = np.random.uniform(0.8, 1.0)
            sz = int(224 * zoom)
            start = (224 - sz) // 2
            crop = img[start:start+sz, start:start+sz]
            img = cv2.resize(crop, (224, 224))
        # Brightness
        if np.random.rand() > 0.5:
            factor = np.random.uniform(0.7, 1.3)
            img = np.clip(img * factor, 0, 1)
        augmented.append(img)
    return np.array(augmented, dtype=np.float32)


# ═══════════════════════════════════════════════════════════════════════
# 3. MAIN TRAINING FUNCTION
# ═══════════════════════════════════════════════════════════════════════
def train_hybrid_model():
    print("=" * 60)
    print("  DermaAI — Hybrid EfficientNetV2-L + SVM Training Pipeline")
    print("=" * 60)

    # ── 3a. Load metadata ──────────────────────────────────────────────
    metadata_path = 'backend/ISIC data/HAM10000_metadata.csv'
    base_dir      = 'backend/ISIC data'

    if not os.path.exists(metadata_path):
        # Try relative to CWD (run from backend/ directly)
        metadata_path = 'ISIC data/HAM10000_metadata.csv'
        base_dir      = 'ISIC data'

    print(f"Loading metadata from: {metadata_path}")
    df = pd.read_csv(metadata_path)
    print(f"Total images in dataset: {len(df)}")

    part1_dir = os.path.join(base_dir, 'HAM10000_images_part_1')
    part2_dir = os.path.join(base_dir, 'HAM10000_images_part_2')

    # ── 3b. Build EfficientNetV2-L feature extractor ───────────────────
    print("\nBuilding EfficientNetV2-L feature extractor…")
    base_model = EfficientNetV2L(
        input_shape=(224, 224, 3),
        include_top=False,
        weights='imagenet'
    )
    base_model.trainable = False

    extractor = models.Sequential([
        base_model,
        layers.GlobalAveragePooling2D(),
    ])
    extractor.summary(line_length=80)

    # ── 3c. Preprocess + extract features in batches ───────────────────
    print("\nStep 1 & 2: Preprocessing + Feature Extraction…")
    BATCH_SIZE = 32
    all_features, all_labels = [], []
    batch_imgs, batch_labels = [], []
    skipped, count = 0, 0

    for idx, row in df.iterrows():
        img_id    = row['image_id']
        label_str = row['dx']
        if label_str not in LABEL_MAPPING:
            skipped += 1
            continue

        fn    = f"{img_id}.jpg"
        path1 = os.path.join(part1_dir, fn)
        path2 = os.path.join(part2_dir, fn)
        path  = path1 if os.path.exists(path1) else (path2 if os.path.exists(path2) else None)

        if path is None:
            skipped += 1
            continue

        img = preprocess_image(path)
        if img is None:
            skipped += 1
            continue

        batch_imgs.append(img)
        batch_labels.append(LABEL_MAPPING[label_str])
        count += 1

        if len(batch_imgs) == BATCH_SIZE:
            # Augment batch  ← Step 2
            aug_imgs = augment_batch(np.array(batch_imgs))
            all_imgs = np.concatenate([np.array(batch_imgs), aug_imgs], axis=0)
            all_lbs  = batch_labels * 2   # double labels for originals + augmented

            feats = extractor.predict(all_imgs, verbose=0)
            all_features.extend(feats)
            all_labels.extend(all_lbs)

            batch_imgs, batch_labels = [], []

            if count % 320 == 0:
                print(f"   Processed {count}/{len(df)} images…")
                gc.collect()

    # Final partial batch
    if batch_imgs:
        aug_imgs = augment_batch(np.array(batch_imgs))
        all_imgs = np.concatenate([np.array(batch_imgs), aug_imgs], axis=0)
        all_lbs  = batch_labels * 2
        feats = extractor.predict(all_imgs, verbose=0)
        all_features.extend(feats)
        all_labels.extend(all_lbs)

    X = np.array(all_features, dtype=np.float32)
    y = np.array(all_labels)
    print(f"\nFeature matrix shape: {X.shape}  |  Labels: {y.shape}")
    print(f"Skipped: {skipped} images")

    # ── 3d. Dataset splitting — 70 / 15 / 15 ──────────────────────────
    print("\nStep 3: Splitting dataset (70% train | 15% val | 15% test)…")
    X_train, X_tmp, y_train, y_tmp = train_test_split(X, y, test_size=0.30, random_state=42, stratify=y)
    X_val,   X_test, y_val, y_test = train_test_split(X_tmp, y_tmp, test_size=0.50, random_state=42, stratify=y_tmp)

    print(f"   Train:      {len(X_train)} samples")
    print(f"   Validation: {len(X_val)}   samples")
    print(f"   Test:       {len(X_test)}  samples")

    # ── 3e. Train SVM Classifier ───────────────────────────────────────
    print("\nStep 4: Training SVM (RBF kernel)…")
    svm = SVC(kernel='rbf', C=10, gamma='scale', probability=True, class_weight='balanced', verbose=True)
    svm.fit(X_train, y_train)

    # Validation
    y_val_pred  = svm.predict(X_val)
    val_acc     = accuracy_score(y_val, y_val_pred)
    print(f"   Validation Accuracy: {val_acc * 100:.2f}%")

    # Test
    y_test_pred = svm.predict(X_test)
    test_acc    = accuracy_score(y_test, y_test_pred)
    print(f"   Test Accuracy:       {test_acc * 100:.2f}%")
    print("\nClassification Report (Test Set):")
    print(classification_report(y_test, y_test_pred,
          target_names=[k for k, v in sorted(LABEL_MAPPING.items(), key=lambda x: x[1])]))

    # ── 3f. Save models ───────────────────────────────────────────────
    out_dir = 'backend' if os.getcwd().endswith('AI Skin Disease') else '.'
    extractor_path = os.path.join(out_dir, 'efficientnetv2l_extractor.keras')
    svm_path       = os.path.join(out_dir, 'svm_classifier.joblib')

    print(f"\nSaving EfficientNetV2-L extractor → {extractor_path}")
    extractor.save(extractor_path)

    print(f"Saving SVM classifier → {svm_path}")
    joblib.dump(svm, svm_path)

    print("\n✅ Training complete!")
    print(f"   Test Accuracy: {test_acc * 100:.2f}%")
    print("\nNext step: Run  python export_onnx.py  to convert to ONNX Runtime format.")


if __name__ == '__main__':
    train_hybrid_model()
