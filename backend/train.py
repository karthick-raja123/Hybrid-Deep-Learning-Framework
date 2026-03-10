import pandas as pd
import numpy as np
import os
import tensorflow as tf
from tensorflow.keras import layers, models
from sklearn.model_selection import train_test_split

def train_model():
    print("Loading dataset...")
    csv_path = 'backend/ISIC data/hmnist_28_28_RGB.csv'
    if not os.path.exists(csv_path):
        print(f"Error: Dataset not found at {csv_path}")
        return
        
    df = pd.read_csv(csv_path)

    # The last column is the label
    X = df.drop('label', axis=1).values
    y = df['label'].values

    # Reshape (10015, 2352) -> (10015, 28, 28, 3) and normalize to [0, 1]
    X = X.reshape(-1, 28, 28, 3) / 255.0

    print("Splitting dataset...")
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    print("Building model...")
    num_classes = 7

    model = models.Sequential([
        layers.Conv2D(32, (3, 3), activation='relu', input_shape=(28, 28, 3)),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(64, (3, 3), activation='relu'),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(64, (3, 3), activation='relu'),
        layers.Flatten(),
        layers.Dense(64, activation='relu'),
        layers.Dropout(0.5),
        layers.Dense(num_classes, activation='softmax')
    ])

    model.compile(optimizer='adam',
                  loss='sparse_categorical_crossentropy',
                  metrics=['accuracy'])

    print("Training model...")
    # Training for 15 epochs to get a decent representation while keeping it fast
    history = model.fit(X_train, y_train, epochs=15, 
                        validation_data=(X_test, y_test), batch_size=32)

    loss, accuracy = model.evaluate(X_test, y_test)
    print(f"Test Evaluation - Loss: {loss:.4f}, Accuracy: {accuracy*100:.2f}%")

    model_save_path = 'backend/skin_disease_model.keras'
    model.save(model_save_path)
    print(f"Model successfully saved to {model_save_path}")

if __name__ == "__main__":
    train_model()
