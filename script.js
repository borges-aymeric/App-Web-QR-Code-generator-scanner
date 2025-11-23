const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

const generateButton = document.getElementById('generate-btn');
const urlInput = document.getElementById('url-input');
const sizeSelect = document.getElementById('size-select');
const colorInput = document.getElementById('color-input');
const bgcolorInput = document.getElementById('bgcolor-input');
const qrResult = document.getElementById('qr-result');
const copyButton = document.getElementById('copy-btn');

const uploadZone = document.getElementById('upload-zone');
const fileInput = document.getElementById('file-input');
const scannedContent = document.getElementById('scanned-content');
const previewImage = document.getElementById('preview-image');

tabButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        const targetTab = button.getAttribute('data-tab');
        
        tabButtons.forEach(function(btn) {
            btn.classList.remove('active');
        });
        
        tabContents.forEach(function(content) {
            content.classList.remove('active');
        });
        
        button.classList.add('active');
        
        const targetContent = document.getElementById(targetTab);
        targetContent.classList.add('active');
        
        if (targetTab === 'generator') {
            const qrImage = document.getElementById('qr-image');
            if (qrImage) {
                qrImage.remove();
            }
            
            const placeholder = qrResult.querySelector('.placeholder-text');
            if (!placeholder) {
                const placeholderText = document.createElement('p');
                placeholderText.className = 'placeholder-text';
                placeholderText.textContent = 'Votre QR Code apparaîtra ici';
                qrResult.insertBefore(placeholderText, copyButton);
            }
            
            copyButton.style.display = 'none';
        } else {
            scannedContent.value = '';
            previewImage.innerHTML = '';
        }
    });
});

function generateQRCode() {
    const url = urlInput.value.trim();
    
    if (!url) {
        alert('Veuillez entrer une URL ou un texte !');
        return;
    }
    
    const size = sizeSelect.value;
    const color = colorInput.value.replace('#', '');
    const bgcolor = bgcolorInput.value.replace('#', '');
    
    const apiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=' + size + 
                   '&color=' + color + 
                   '&bgcolor=' + bgcolor + 
                   '&data=' + encodeURIComponent(url);
    
    const placeholder = qrResult.querySelector('.placeholder-text');
    if (placeholder) {
        placeholder.remove();
    }
    
    let qrImage = document.getElementById('qr-image');
    
    if (!qrImage) {
        qrImage = document.createElement('img');
        qrImage.id = 'qr-image';
        qrImage.alt = 'QR Code';
        qrResult.insertBefore(qrImage, copyButton);
    }
    
    qrImage.src = apiUrl;
    copyButton.style.display = 'flex';
}

generateButton.addEventListener('click', generateQRCode);

urlInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        generateQRCode();
    }
});

uploadZone.addEventListener('click', function() {
    fileInput.click();
});

uploadZone.addEventListener('dragover', function(event) {
    event.preventDefault();
    uploadZone.classList.add('dragover');
});

uploadZone.addEventListener('dragleave', function() {
    uploadZone.classList.remove('dragover');
});

uploadZone.addEventListener('drop', function(event) {
    event.preventDefault();
    uploadZone.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

fileInput.addEventListener('change', function(event) {
    if (event.target.files.length > 0) {
        handleFile(event.target.files[0]);
    }
});

document.addEventListener('paste', function(event) {
    const items = event.clipboardData.items;
    
    for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
            const blob = items[i].getAsFile();
            handleFile(blob);
            break;
        }
    }
});

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Veuillez sélectionner une image');
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(event) {
        const imageData = event.target.result;
        
        previewImage.innerHTML = '<img src="' + imageData + '" alt="Image à scanner" />';
        
        decodeQRCode(imageData);
    };
    
    reader.readAsDataURL(file);
}

function decodeQRCode(imageData) {
    const img = new Image();
    
    img.onload = function() {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        
        const ctx = canvas.getContext('2d');
        
        ctx.drawImage(img, 0, 0);
        
        const imageDataObj = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        const code = jsQR(imageDataObj.data, imageDataObj.width, imageDataObj.height);
        
        if (code) {
            scannedContent.value = code.data;
        } else {
            scannedContent.value = '';
            alert('Aucun QR Code détecté dans l\'image. Veuillez essayer avec une autre image.');
        }
    };
    
    img.src = imageData;
}

copyButton.addEventListener('click', async function() {
    const qrImage = document.getElementById('qr-image');
    
    if (!qrImage) {
        return;
    }
    
    try {
        const response = await fetch(qrImage.src);
        const blob = await response.blob();
        
        await navigator.clipboard.write([
            new ClipboardItem({
                [blob.type]: blob
            })
        ]);
        
        const originalHTML = copyButton.innerHTML;
        
        copyButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        copyButton.style.background = '#4caf50';
        copyButton.style.borderColor = '#4caf50';
        
        setTimeout(function() {
            copyButton.innerHTML = originalHTML;
            copyButton.style.background = 'white';
            copyButton.style.borderColor = '#e0f2fe';
        }, 2000);
        
    } catch (error) {
        console.error('Erreur lors de la copie:', error);
        alert('Impossible de copier l\'image. Veuillez réessayer.');
    }
});
