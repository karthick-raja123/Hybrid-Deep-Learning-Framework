import React, { createContext, useContext, useState } from 'react';

const ImageContext = createContext();

export const useImage = () => useContext(ImageContext);

export const ImageProvider = ({ children }) => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [result, setResult] = useState(null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [inferenceTime, setInferenceTime] = useState(0);
    const [qualityScore, setQualityScore] = useState(0);

    const resetAnalysis = () => {
        setSelectedImage(null);
        setPreviewUrl(null);
        setResult(null);
        setIsCameraOpen(false);
        setInferenceTime(0);
        setQualityScore(0);
    };

    const value = {
        selectedImage, setSelectedImage,
        previewUrl, setPreviewUrl,
        result, setResult,
        isCameraOpen, setIsCameraOpen,
        inferenceTime, setInferenceTime,
        qualityScore, setQualityScore,
        resetAnalysis
    };

    return (
        <ImageContext.Provider value={value}>
            {children}
        </ImageContext.Provider>
    );
};
