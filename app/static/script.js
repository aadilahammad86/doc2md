const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const fileInfo = document.getElementById('file-info');
const convertBtn = document.getElementById('convert-btn');
const loading = document.getElementById('loading');

let selectedFiles = [];

['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, highlight, false);
});

['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, unhighlight, false);
});

function highlight(e) {
    dropZone.classList.add('dragover');
}

function unhighlight(e) {
    dropZone.classList.remove('dragover');
}

dropZone.addEventListener('drop', handleDrop, false);

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
}

fileInput.addEventListener('change', function () {
    handleFiles(this.files);
});

function handleFiles(files) {
    if (files.length > 0) {
        // Convert FileList to Array
        selectedFiles = Array.from(files);
        updateFileListUI();
        convertBtn.disabled = false;
    }
}

function updateFileListUI() {
    fileInfo.innerHTML = '';
    selectedFiles.forEach(file => {
        const div = document.createElement('div');
        div.className = 'file-item';
        div.textContent = `📄 ${file.name}`;
        fileInfo.appendChild(div);
    });
}

convertBtn.addEventListener('click', async () => {
    if (selectedFiles.length === 0) return;

    convertBtn.classList.add('hidden');
    loading.classList.remove('hidden');

    const formData = new FormData();
    selectedFiles.forEach(file => {
        formData.append('files', file); // Note: key matches FastAPI parameter name 'files'
    });

    try {
        const response = await fetch('/convert', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Conversion failed');
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;

        // Get filename from header or default
        const contentDisposition = response.headers.get('Content-Disposition');
        let filename = selectedFiles.length > 1 ? 'converted_docs.zip' : 'converted.md';

        if (contentDisposition) {
            const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
            if (filenameMatch && filenameMatch.length === 2)
                filename = filenameMatch[1];
        } else if (selectedFiles.length === 1) {
            const originalName = selectedFiles[0].name;
            const nameWithoutExt = originalName.substring(0, originalName.lastIndexOf('.')) || originalName;
            filename = `${nameWithoutExt}.md`;
        }

        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
    } catch (error) {
        alert('Error converting file: ' + error.message);
    } finally {
        convertBtn.classList.remove('hidden');
        loading.classList.add('hidden');
    }
});
