/**
 * Global API Configuration
 * 
 * In DEVELOPMENT:  Points directly to the FastAPI backend on port 8000
 * In PRODUCTION:   Set VITE_API_URL to your deployed backend URL
 */

export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";
