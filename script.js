// Close Disclaimer
function closeModal() {
    document.getElementById('disclaimer-modal').style.display = 'none';
}

// File Preview Logic
document.getElementById('file').addEventListener('change', function(e) {
    const previewArea = document.getElementById('previewArea');
    const file = e.target.files[0];
    
    if (file) {
        previewArea.innerHTML = `<p style="font-size:0.8rem">Ready to upload: ${file.name}</p>`;
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (event) => {
                previewArea.innerHTML += `<img src="${event.target.result}">`;
            };
            reader.readAsDataURL(file);
        }
    }
});

// Form Submission (Simulated)
document.getElementById('legalForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Application Submitted Successfully! I will contact you on WhatsApp shortly to verify your documents.");
});