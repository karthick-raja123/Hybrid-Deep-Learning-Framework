import os
from fpdf import FPDF
from datetime import datetime

class PDFReport(FPDF):
    def header(self):
        # Logo or Header Title
        self.set_font('Arial', 'B', 20)
        self.set_text_color(11, 25, 44) # Primary color
        self.cell(0, 15, 'DermaAI Clinical Analysis Report', border=0, ln=1, align='C')
        
        self.set_font('Arial', 'I', 10)
        self.set_text_color(100, 100, 100)
        self.cell(0, 10, f'Generated on: {datetime.now().strftime("%Y-%m-%d %H:%M:%S")}', border=0, ln=1, align='C')
        self.ln(5)

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, 'Page ' + str(self.page_no()) + ' | Disclaimer: This result is generated using AI. Please consult a dermatologist for medical confirmation.', 0, 0, 'C')

def generate_diagnostic_pdf(image_path, disease_name, confidence, risk_level, next_steps, output_path, quality_score=None, inference_time=None, digital_hair_removal=None, shadow_reduction=None):
    pdf = PDFReport()
    pdf.add_page()
    
    # Analyze Image Section
    pdf.set_font('Arial', 'B', 14)
    pdf.set_text_color(0, 180, 216) # Accent Color
    pdf.cell(0, 10, 'Uploaded Image:', ln=1)
    
    if os.path.exists(image_path):
        # We need to ensure the image fits well
        pdf.image(image_path, x=20, w=80)
    else:
        pdf.set_font('Arial', '', 12)
        pdf.cell(0, 10, 'No image available', ln=1)
    
    pdf.ln(10)
    
    # Results Section
    pdf.set_font('Arial', 'B', 16)
    pdf.set_text_color(11, 25, 44)
    pdf.cell(0, 10, 'Diagnosis Results', ln=1)
    pdf.set_fill_color(240, 240, 240)
    
    # Condition
    pdf.set_font('Arial', 'B', 12)
    pdf.cell(40, 10, 'Condition:', border=0)
    pdf.set_font('Arial', '', 12)
    pdf.set_text_color(200, 50, 50) if risk_level == "High" else pdf.set_text_color(0, 0, 0)
    pdf.cell(0, 10, disease_name, border=0, ln=1)
    
    # Confidence
    pdf.set_text_color(0, 0, 0)
    pdf.set_font('Arial', 'B', 12)
    pdf.cell(40, 10, 'AI Confidence:', border=0)
    pdf.set_font('Arial', '', 12)
    pdf.cell(0, 10, f"{confidence}%", border=0, ln=1)
    
    # Risk Level
    pdf.set_font('Arial', 'B', 12)
    pdf.cell(40, 10, 'Risk Level:', border=0)
    pdf.set_font('Arial', 'B', 12)
    if risk_level == "High":
        pdf.set_text_color(211, 47, 47) # Red
    elif risk_level == "Moderate":
        pdf.set_text_color(245, 124, 0) # Orange
    else:
        pdf.set_text_color(56, 142, 60) # Green
    pdf.cell(0, 10, risk_level, border=0, ln=1)
    
    pdf.ln(5)
    
    # Metadata / Telemetry Section
    if quality_score or inference_time:
        pdf.set_text_color(11, 25, 44)
        pdf.set_font('Arial', 'B', 14)
        pdf.cell(0, 10, 'Processing Telemetry', ln=1)
        
        pdf.set_font('Arial', '', 11)
        pdf.set_text_color(50, 50, 50)
        
        if quality_score:
            pdf.cell(50, 8, 'Input Quality Score:', border=0)
            pdf.cell(0, 8, f"{quality_score}/100", border=0, ln=1)
        if inference_time:
            pdf.cell(50, 8, 'Inference Time:', border=0)
            pdf.cell(0, 8, f"{inference_time}s", border=0, ln=1)
        if digital_hair_removal:
            pdf.cell(50, 8, 'Digital Hair Removal:', border=0)
            pdf.cell(0, 8, str(digital_hair_removal), border=0, ln=1)
        if shadow_reduction:
            pdf.cell(50, 8, 'Light/Shadow Correction:', border=0)
            pdf.cell(0, 8, str(shadow_reduction), border=0, ln=1)
            
        pdf.ln(5)
    
    # Recommendations
    pdf.set_text_color(11, 25, 44)
    pdf.set_font('Arial', 'B', 14)
    pdf.cell(0, 10, 'Treatment Advice & Next Steps', ln=1)
    
    pdf.set_font('Arial', '', 11)
    pdf.set_text_color(50, 50, 50)
    for step in next_steps:
        pdf.cell(10, 8, '-', align='R')
        pdf.cell(0, 8, step, ln=1)
        
    pdf.ln(5)
    
    # Precautions
    pdf.set_text_color(11, 25, 44)
    pdf.set_font('Arial', 'B', 14)
    pdf.cell(0, 10, 'Precautions', ln=1)
    pdf.set_font('Arial', '', 11)
    pdf.set_text_color(50, 50, 50)
    precautions = [
        "Avoid scratching or irritating the localized affected area.",
        "Apply strict UV protection measures when outdoors.",
        "Keep the area clean and dry. Avoid harsh chemical soaps."
    ]
    for p in precautions:
        pdf.cell(10, 8, '-', align='R')
        pdf.cell(0, 8, p, ln=1)

    # Emergency Alerts
    if risk_level == "High":
        pdf.ln(5)
        pdf.set_fill_color(254, 242, 242)
        pdf.set_text_color(220, 38, 38)
        pdf.set_font('Arial', 'B', 12)
        pdf.cell(0, 10, 'EMERGENCY ALERT:', ln=1, fill=True)
        pdf.set_font('Arial', '', 11)
        pdf.multi_cell(0, 8, "High risk anomaly detected. Seeking professional biopsy is strongly advised immediately to rule out malignancy.", fill=True)
    
    pdf.output(output_path)
    return output_path
