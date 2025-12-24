import io
import os
import mammoth
import pandas as pd
from pdfminer.high_level import extract_text
from markdownify import markdownify as md

def convert_to_md(file_stream: io.BytesIO, filename: str) -> str:
    ext = os.path.splitext(filename)[1].lower()
    
    if ext == '.docx':
        result = mammoth.convert_to_html(file_stream)
        html = result.value
        return md(html)
    
    elif ext == '.pdf':
        text = extract_text(file_stream)
        return text  # PDF to MD is complex, text extraction is a safe baseline
        
    elif ext == '.csv':
        df = pd.read_csv(file_stream)
        return df.to_markdown(index=False)
        
    elif ext == '.txt':
        return file_stream.read().decode('utf-8')
        
    else:
        # Fallback to plain text read if possible
        try:
            return file_stream.read().decode('utf-8')
        except:
            return f"Unsupported file format: {ext}"
