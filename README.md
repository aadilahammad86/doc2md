# Doc2MD - Document to Markdown Converter

Doc2MD is a cross-platform, Dockerized web application that allows users to convert various document formats (DOCX, PDF, CSV, TXT) into Markdown. It supports batch processing, allowing you to convert multiple files at once and download them as a ZIP archive.

## 🚀 Features

-   **Cross-Platform**: Runs on Windows, Linux, and macOS via Docker.
-   **Batch Conversion**: Upload multiple files simultaneously.
-   **Instant Download**:
    -   Single file → `.md` download.
    -   Multiple files → `.zip` download containing all converted `.md` files.
-   **Modern UI**: Clean, dark-themed drag-and-drop interface.
-   **Formats Supported**:
    -   `DOCX` (Word Documents)
    -   `PDF` (Portable Document Format)
    -   `CSV` (Comma Separated Values) -> Converts to Markdown Tables
    -   `TXT` (Plain Text)

## 🛠️ Tech Stack

This project was built using the following technologies:

-   **Backend**: [FastAPI](https://fastapi.tiangolo.com/) (Python) - High-performance web framework.
-   **Frontend**: HTML5, CSS3, Vanilla JavaScript - For a lightweight and fast UI.
-   **Containerization**: [Docker](https://www.docker.com/) & Docker Compose - For consistent deployment.
-   **Libraries**:
    -   `mammoth`: High-quality DOCX to HTML conversion.
    -   `markdownify`: HTML to Markdown conversion.
    -   `pdfminer.six`: PDF text extraction.
    -   `pandas`: CSV handling.

## ⚙️ How It Works

1.  **Frontend**: The user drags and drops files into the UI. The JavaScript frontend handles the file selection and sends them to the backend API (`/convert`) via a `POST` request using `FormData`.
2.  **API Layer**: FastAPI receives the list of files.
3.  **Processing**:
    -   The app iterates through each file and identifies its extension.
    -   It selects the appropriate conversion strategy (e.g., `mammoth` for docx, `pandas` for csv).
    -   It converts the content to Markdown text in-memory.
4.  **Response**:
    -   If a single file was uploaded, it streams the Markdown content directly back to the browser.
    -   If multiple files were uploaded, it creates an in-memory ZIP file containing all Markdown files and streams the ZIP back.

## 📦 Installation & Setup

### Prerequisites

-   **Docker Desktop**: Ensure Docker is installed and running.
-   **Git**: To clone the repository.

### Steps

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/aadilahammad86/doc2md.git
    cd doc2md
    ```

2.  **Run with Docker Compose**
    ```bash
    docker compose up --build
    ```
    *Note for WSL Users: If running from WSL, ensure Docker Desktop is running on Windows. The app uses `network_mode: host` for seamless connectivity.*

3.  **Access the App**
    Open your browser and navigate to:
    ```
    http://localhost:8000
    ```

## 📝 Usage

1.  Open the web interface.
2.  Click **Browse Files** or drag and drop your documents into the drop zone.
3.  You will see a list of selected files.
4.  Click **Convert to Markdown**.
5.  Your converted files will start downloading immediately.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
