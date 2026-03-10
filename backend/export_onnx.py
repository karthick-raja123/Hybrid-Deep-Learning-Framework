"""
export_onnx.py — Convert EfficientNetV2-L Keras extractor to ONNX.
Uses SavedModel intermediate format to avoid Keras tensor name issues.
"""
import os, sys
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"

MODEL_KERAS = "efficientnetv2l_extractor.keras"
MODEL_SAVED = "temp_saved_model"
MODEL_ONNX  = "efficientnetv2l_extractor.onnx"

if not os.path.exists(MODEL_KERAS):
    print(f"ERROR: {MODEL_KERAS} not found.")
    sys.exit(1)

print("Step 1: Loading Keras model…")
import tensorflow as tf
from tensorflow.keras.models import load_model
model = load_model(MODEL_KERAS)
print(f"  Input shape: {model.input_shape}")

print("Step 2: Exporting as TF SavedModel…")
model.export(MODEL_SAVED)
print(f"  SavedModel exported to: {MODEL_SAVED}/")

print("Step 3: Converting SavedModel → ONNX…")
import subprocess
result = subprocess.run(
    [sys.executable, "-m", "tf2onnx.convert",
     "--saved-model", MODEL_SAVED,
     "--output", MODEL_ONNX,
     "--opset", "13"],
    capture_output=True, text=True
)
print(result.stdout)
if result.returncode != 0:
    print("STDERR:", result.stderr)
    sys.exit(1)

print(f"✅  ONNX export complete → {MODEL_ONNX}")
print(f"   Size: {os.path.getsize(MODEL_ONNX) / 1024 / 1024:.1f} MB")

# Cleanup
import shutil
shutil.rmtree(MODEL_SAVED, ignore_errors=True)
print("   Cleaned up temp SavedModel directory.")
