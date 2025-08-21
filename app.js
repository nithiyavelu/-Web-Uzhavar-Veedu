const voiceSearch = document.getElementById('voiceSearch');
const micBtn = document.getElementById('micBtn');
const searchResult = document.getElementById('searchResult');

// Tamil Speech Recognition
let recognition;
if ('webkitSpeechRecognition' in window) {
    recognition = new webkitSpeechRecognition();
    recognition.lang = 'ta-IN'; // Tamil
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript.trim();
        voiceSearch.value = transcript;
        searchCropByVoice(transcript);
    };
    recognition.onerror = function(event) {
        searchResult.textContent = "குரல் அடையாளம் காண முடியவில்லை.";
    };
} else {
    micBtn.disabled = true;
    searchResult.textContent = "உங்கள் உலாவியில் குரல் தேடல் ஆதரவு இல்லை.";
}
micBtn.onclick = () => {
    if (recognition) {
        recognition.start();
        searchResult.textContent = "குரலை பதிவு செய்யவும்...";
    }
};

// Function to search crop by recognized Tamil text using crops.js data
function searchCropByVoice(query) {
    const found = crops.find(crop =>
        crop.name.includes(query) || crop.english.toLowerCase().includes(query.toLowerCase())
    );
    if (found) {
        searchResult.innerHTML = `
            <b>பயிர் பெயர்:</b> ${found.name} (${found.english})<br>
            <b>மண்:</b> ${found.soil}<br>
            <b>பருவம்:</b> ${found.season}<br>
            <b>விவரம்:</b> ${found.details}<br>
            <b>பராமரிப்பு:</b> ${found.care}<br>
            <b>அறுவடை:</b> ${found.harvest}
        `;
    } else {
        searchResult.textContent = "பயிர் கிடைக்கவில்லை";
    }
}

// Crop Info Search by Text Input
const cropSearch = document.getElementById('cropSearch');
const cropDetails = document.getElementById('cropDetails');

    // ...existing code...

// Disease Detection Section
const detectBtn = document.getElementById('detectBtn');
const diseaseResult = document.getElementById('diseaseResult');
let selectedFile = null;

function handleImage(input) {
    if (input.files && input.files[0]) {
        document.getElementById('selectedFileName').textContent = input.files[0].name;

        
    }
}

detectBtn.onclick = () => {
    if (!selectedFile) {
        diseaseResult.innerHTML = "<span style='color:red'>புகைப்படத்தை தேர்வு செய்யவும்.</span>";
        return;
    }
}

// Example disease/solution data (expand as needed)
const diseaseSolutions = {
    "blight": {
        name: "Blight / பிளைட்",
        solution: `
            <ul>
                <li>வெந்தயக் கலவையை (2 டீஸ்பூன் வெந்தயம் + 1 லிட்டர் நீர்) அடிக்கடி தெளிக்கவும்.</li>
                <li>பூண்டு நீர்க்கலவையை (10 பூண்டு பற்கள் அரைத்து, 1 லிட்டர் நீரில் கலந்து) வாரம் இருமுறை தெளிக்கவும்.</li>
            </ul>
        `
    },
    "leaf spot": {
        name: "Leaf Spot / இலைப்புள்ளி",
        solution: `
            <ul>
                <li>நெய் மற்றும் பூண்டு கலவையை இலைமீது தெளிக்கவும்.</li>
                <li>பஞ்சகவ்யம் (5 பொருள் கலவை – மாட்டு பசுங்குடி, பசும்பால், தயிர், நெய், முத்திரை) தெளிக்கலாம்.</li>
                <li>பூண்டு நீர்கலவை: 10 பூண்டு பற்கள் + 1 லிட்டர் நீர். இவற்றை அரைத்து வடிகட்டி, வாரம் 2 முறை இலை மீது தெளிக்கவும். இது பூஞ்சை மற்றும் பாக்டீரியா எதிர்ப்பு சக்தியைக் கொண்டது.</li>
            </ul>
        `
    },
    "powdery mildew": {
        name: "Powdery Mildew / தூள் பூஞ்சை",
        solution: `
            <ul>
                <li>1 லிட்டர் நீரில் 1 டீஸ்பூன் சோடா (Baking Soda) மற்றும் சிறிதளவு எண்ணெய் சேர்த்து தெளிக்கவும்.</li>
                <li>மஞ்சள் தூள் + தயிர் கலவை நல்லது.</li>
            </ul>
        `
    },
    "downy mildew": {
        name: "Downy Mildew / சார்பபூஞ்சை",
        solution: `
            <ul>
                <li>இஞ்சி, பூண்டு மற்றும் பச்சை மிளகாய் அரைத்து நீரில் கலந்து தெளிக்கலாம்.</li>
                <li>வெப்பநிலை கட்டுப்பாடு மற்றும் நல்ல காற்றோட்டம் தேவை.</li>
            </ul>
        `
    },
    "root rot": {
        name: "Root Rot / வேர் அழுகல்",
        solution: `
            <ul>
                <li>சாங்கிலி பூண்டு (Neem Cake) மற்றும் பஞ்சகவ்யம் சேர்த்து மண்ணில் கலக்கவும்.</li>
                <li>மண்ணை அதிகமாக ஈரமாக வைக்க வேண்டாம் (overwatering தவிர்க்கவும்).</li>
            </ul>
        `
    },
    "anthracnose": {
        name: "Anthracnose / கருப்பு புள்ளி நோய்",
        solution: `
            <ul>
                <li>பூண்டு, பச்சை மிளகாய், இஞ்சி கலவை தெளிக்கலாம்.</li>
                <li>அகத்திக்கீரை சாறு+தயிர் கலவையும் பயனுள்ளதாக இருக்கும்.</li>
            </ul>
        `
    },
    "rust": {
        name: "Rust / தாது நோய்",
        solution: `
            <ul>
                <li>பசும்பாலில் மஞ்சள் தூள் கலந்து தெளிக்கவும்.</li>
                <li>காய்ந்த இலை, பூண்டு தண்ணீர் கலவை பயனுள்ளதாக இருக்கும்.</li>
            </ul>
        `
    },
    "bacterial wilt": {
        name: "Bacterial Wilt / பாக்டீரியா வாடல்",
        solution: `
            <ul>
                <li>பூண்டு நீர்த்தேவையுடன் பஞ்சகவ்யம் சேர்த்து தெளிக்கவும்.</li>
                <li>வேர் பகுதியில் நீர் தேங்காமல் பார்த்துக்கொள்ள வேண்டும்.</li>
            </ul>
        `
    },
    "mosaic virus": {
        name: "Mosaic Virus / மோசைக் வைரஸ்",
        solution: `
            <ul>
                <li>பாதிக்கப்பட்ட இலைகளை உடனே அகற்றவும்.</li>
                <li>பூண்டு, மஞ்சள் மற்றும் தயிர் கலவை தெளிக்கவும்.</li>
            </ul>
        `
    },
    "healthy": {
        name: "No Disease / நோய் இல்லை",
        solution: "உங்கள் பயிர் ஆரோக்கியமாக உள்ளது!"
    }
};

// Simulate detection (random for demo)
detectBtn.onclick = () => {
    if (!cropImage.files.length) {
        diseaseResult.innerHTML = "<span style='color:red'>புகைப்படத்தை தேர்வு செய்யவும்.</span>";
        return;
    }
    // Simulate detection (random)
    const diseases = Object.keys(diseaseSolutions);
    const detected = diseases[Math.floor(Math.random() * diseases.length)];
    const info = diseaseSolutions[detected];
    diseaseResult.innerHTML = `
        <b>நோய்:</b> ${info.name}
    `;
};

// Show result immediately after file selection (optional)
cropImage.onchange = detectBtn.onclick;
// List all diseases for selection
const treatmentSuggestion = document.getElementById('treatmentSuggestion');
const solutionResult = document.getElementById('solutionResult');
const getSolutionBtn = document.getElementById('getSolutionBtn');

// Only show diseases that have a solution (skip "healthy")
const diseaseList = Object.entries(diseaseSolutions)
    .filter(([key, val]) => key !== "healthy")
    .map(([key, val]) => `<option value="${key}">${val.name}</option>`)
    .join('');

treatmentSuggestion.innerHTML = `
    <select id="diseaseSelect">
        <option value="">-- நோயை தேர்வு செய்யவும் --</option>
        ${diseaseList}
    </select>
`;

getSolutionBtn.onclick = function() {
    const select = document.getElementById('diseaseSelect');
    const key = select.value;
    if (key && diseaseSolutions[key] && diseaseSolutions[key].solution) {
        solutionResult.innerHTML = `<b>தீர்வு:</b> ${diseaseSolutions[key].solution}`;
    } else {
        solutionResult.innerHTML = "<span style='color:red'>நோயை தேர்வு செய்யவும்.</span>";
    }
};
const careGuideDiv = document.getElementById('careGuide');
const cropGuideSearch = document.getElementById('cropGuideSearch');


const showInfoBtn = document.getElementById('showInfoBtn');

showInfoBtn.onclick = function() {
    const query = cropSearch.value.trim();
    if (query.length === 0) {
        cropDetails.textContent = '';
        return;
    }
    const found = crops.find(crop =>
        crop.name.includes(query) || (crop.english && crop.english.toLowerCase().includes(query.toLowerCase()))
    );
    if (found) {
        cropDetails.innerHTML = `
            <b>பயிர் பெயர்:</b> ${found.name} (${found.english})<br>
            <b>மண்:</b> ${found.soil}<br>
            <b>பருவம்:</b> ${found.season}<br>
            <b>விவரம்:</b> ${found.details}<br>
            <b>பராமரிப்பு:</b> ${found.care}<br>
            <b>அறுவடை:</b> ${found.harvest}
        `;
    } else {
        cropDetails.innerHTML = "<span style='color:red'>பயிர் கிடைக்கவில்லை.</span>";
    }
};
cropGuideSearch.addEventListener('input', function() {
    const query = cropGuideSearch.value.trim();
    if (query.length === 0) {
        careGuideDiv.textContent = '';
        return;
    }
    const found = crops.find(crop =>
        crop.name.includes(query) || (crop.english && crop.english.toLowerCase().includes(query.toLowerCase()))
    );
    if (found && found.careGuide) {
        careGuideDiv.innerHTML = `<b>வழிகாட்டி:</b><br>${found.careGuide}`;
    } else {
        careGuideDiv.innerHTML = "<span style='color:red'>பயிர் பராமரிப்பு வழிகாட்டி கிடைக்கவில்லை.</span>";
    }
});

 // ...existing code...

// Handle the contact form submission
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("✅ ஆர்டர் வெற்றிகரமாக பதிவு செய்யப்பட்டது!");
    contactForm.reset();
  });
}

function addToCart() {
    // Get the selected product
    const selected = document.querySelector('input[name="food"]:checked');
    if (selected) {
        alert(selected.value + " கார்ட்டில் சேர்க்கப்பட்டது!");
    } else {
        alert("தயவு செய்து ஒரு பொருளை தேர்வு செய்யவும்.");
    }
}
let videoStream = null;

function openCamera() {
    document.getElementById('cameraModal').style.display = 'block';
    const video = document.getElementById('video');
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            videoStream = stream;
            video.srcObject = stream;
        });
}

function capturePhoto() {
    const video = document.getElementById('video');
    const canvas = document.getElementById('canvas');
    canvas.style.display = 'block';
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    // You can use canvas.toDataURL() or canvas.toBlob() to get the image data
    closeCamera();
}

function closeCamera() {
    document.getElementById('cameraModal').style.display = 'none';
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
    }
}