from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import StreamingResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
import io
import os
import zipfile
from typing import List
from .converter import convert_to_md

app = FastAPI(title="Doc2MD")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files
app.mount("/static", StaticFiles(directory="app/static"), name="static")

@app.get("/")
async def read_index():
    from fastapi.responses import FileResponse
    return FileResponse("app/static/index.html")

@app.post("/convert")
async def convert_file(files: List[UploadFile] = File(...)):
    try:
        # If single file
        if len(files) == 1:
            file = files[0]
            content = await file.read()
            filename = file.filename
            
            md_content = convert_to_md(io.BytesIO(content), filename)
            
            return StreamingResponse(
                io.BytesIO(md_content.encode('utf-8')),
                media_type="text/markdown",
                headers={"Content-Disposition": f"attachment; filename={os.path.splitext(filename)[0]}.md"}
            )
        
        # If multiple files, zip them
        else:
            zip_buffer = io.BytesIO()
            with zipfile.ZipFile(zip_buffer, "w", zipfile.ZIP_DEFLATED) as zip_file:
                for file in files:
                    content = await file.read()
                    filename = file.filename
                    try:
                        md_content = convert_to_md(io.BytesIO(content), filename)
                        new_filename = os.path.splitext(filename)[0] + ".md"
                        zip_file.writestr(new_filename, md_content)
                    except Exception as e:
                        # Add validation error as a text file in zip
                        error_filename = os.path.splitext(filename)[0] + "_error.txt"
                        zip_file.writestr(error_filename, f"Error converting {filename}: {str(e)}")

            zip_buffer.seek(0)
            return StreamingResponse(
                zip_buffer,
                media_type="application/zip",
                headers={"Content-Disposition": "attachment; filename=converted_docs.zip"}
            )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
