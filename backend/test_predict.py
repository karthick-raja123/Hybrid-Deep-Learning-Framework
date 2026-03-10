"""Quick end-to-end test: picks a real ISIC image, sends it to /predict, and prints result."""
import requests, os, sys

img_dir = "ISIC data/HAM10000_images_part_1"
imgs = [f for f in os.listdir(img_dir) if f.endswith(".jpg")]
test_img = os.path.join(img_dir, imgs[0])
print(f"Testing with: {test_img}")

try:
    with open(test_img, "rb") as f:
        r = requests.post(
            "http://localhost:8000/predict",
            files={"file": (imgs[0], f, "image/jpeg")},
            data={"user_id": "test_user"},
            headers={"Authorization": "Bearer dev_test_token_12345678901234567890"},
            timeout=60,
        )
    print(f"Status: {r.status_code}")
    if r.status_code == 200:
        d = r.json()
        print(f"Disease:       {d['disease']}")
        print(f"Confidence:    {d['confidence_score']}%")
        print(f"Severity:      {d['severity_level']}")
        print(f"Inference:     {d['inference_time']} ms")
        print(f"Mode:          {d.get('inference_mode', 'N/A')}")
        print(f"Steps:         {d['nextSteps']}")
        print("LIVE PREDICTION TEST: PASSED")
    else:
        print(f"ERROR: {r.text}")
except Exception as e:
    print(f"ERROR: {e}")
