// --- 1. बजट कैलकुलेटर (Cost Calculator) ---
function calculateCost() {
    const type = document.getElementById('calcType').value;
    const qty = parseFloat(document.getElementById('calcArea').value) || 0;
    let price = 0;

    if (type === 'shed') {
        price = qty * 400; // शेड फैब्रिकेशन: ₹400 प्रति नग (पर काउंट)
    } else if (type === 'gate') {
        price = qty * 80;  // मेन गेट व ग्रिल: ₹80 प्रति किलोग्राम
    } else if (type === 'steel') {
        price = qty * 450; // SS रेलिंग (औसत अनुमान)
    } else {
        price = 0;         // वुडन वर्क (कस्टम)
    }

    // कुल कीमत को फॉर्मेट करके दिखाएं
    document.getElementById('calcPrice').innerText = '₹' + price.toLocaleString('en-IN');
}

// कैलकुलेटर के एस्टिमेट को व्हाट्सएप पर भेजने का फंक्शन
function sendCalcToWA() {
    const typeSelect = document.getElementById('calcType');
    const typeText = typeSelect.options[typeSelect.selectedIndex].text;
    const qty = document.getElementById('calcArea').value || 0;
    const price = document.getElementById('calcPrice').innerText;

    if (qty <= 0) {
        alert('कृपया सही मात्रा (Quantity) दर्ज करें!');
        return;
    }

    const message = `नमस्ते, मुझे Panchal Fabrication Work से निम्नलिखित काम का एस्टिमेट मिला है:%0A- काम का प्रकार: ${typeText}%0A- मात्रा: ${qty}%0A- कुल अनुमानित लागत: ${price}%0A%0Aकृपया इस पर आगे बात करें।`;
    
    window.open(`https://wa.me/919996310053?text=${message}`, '_blank');
}

// --- 2. गैलरी पॉपअप सिस्टम (Service Gallery Modal) ---
function openGallery(serviceKey) {
    const modal = document.getElementById('galleryModal');
    const modalTitle = document.getElementById('modalTitle');
    const grid = document.getElementById('modalGalleryGrid');
    
    // सेवा के नाम तय करें
    const titles = {
        'shed': 'इंडस्ट्रियल एवं डोमेस्टिक शेड गैलरी',
        'gate': 'आधुनिक गेट और सेफ्टी ग्रिल गैलरी',
        'steel': 'स्टेनलेस स्टील (SS) रेलिंग गैलरी',
        'structure': 'हैवी स्ट्रक्चरल फैब्रिकेशन गैलरी',
        'shutter': 'रोलिंग शटर एवं चैनल गेट गैलरी',
        'stairs': 'स्पाइरल सीढ़ी एवं खिड़की ग्रिल गैलरी',
        'pipe': 'MS एवं GI पाइप फैब्रिकेशन गैलरी',
        'aluminium': 'एल्युमिनियम एवं ग्लास वर्क गैलरी',
        'tin': 'पॉलीकार्बोनेट व फाइबर शेड गैलरी',
        'furniture': 'कस्टमाइज्ड लोहे का फर्नीचर गैलरी',
        'wood': 'लकड़ी एवं प्लाईवुड फर्नीचर गैलरी'
    };

    modalTitle.innerText = titles[serviceKey] || 'Our Work Gallery';
    grid.innerHTML = '';

    // गैलरी में दिखाने के लिए सैंपल फोटो (आप बाद में असली फोटो के पाथ डाल सकते हैं)
    for (let i = 1; i <= 4; i++) {
        const img = document.createElement('img');
        img.src = `https://placehold.co/300x200/1e293b/f59e0b?text=${serviceKey.toUpperCase()}+Photo+${i}`;
        img.alt = `${serviceKey} work photo ${i}`;
        grid.appendChild(img);
    }

    modal.style.display = 'block';
}

function closeGallery() {
    document.getElementById('galleryModal').style.display = 'none';
}

// विंडो के बाहर क्लिक करने पर गैलरी बंद हो जाए
window.onclick = function(event) {
    const modal = document.getElementById('galleryModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// --- 3. इन्क्वायरी फॉर्म व्हाट्सएप पर भेजने के लिए ---
function sendToWhatsApp(event) {
    event.preventDefault();
    
    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const service = document.getElementById('custService').value;
    const msg = document.getElementById('custMsg').value;

    const text = `नया ऑर्डर / इन्क्वायरी:%0A- नाम: ${name}%0A- फोन: ${phone}%0A- सेवा: ${service}%0A- मैसेज: ${msg}`;
    
    window.open(`https://wa.me/919996310053?text=${text}`, '_blank');
}

// --- 4. भाषा बदलने का स्विच (Language Toggle - हिंदी/English) ---
let isHindi = true;
function toggleLanguage() {
    isHindi = !isHindi;
    const btn = document.getElementById('langBtn');
    const badge = document.getElementById('heroBadge');
    const subtitle = document.getElementById('heroSubtitle');

    if (!isHindi) {
        btn.innerText = "🌐 हिन्दी";
        if(badge) badge.innerText = "Best Fabrication Services";
        if(subtitle) subtitle.innerText = "We provide strong, durable and modern fabrication & wooden work.";
    } else {
        btn.innerText = "🌐 English";
        if(badge) badge.innerText = "सर्वश्रेष्ठ फैब्रिकेशन सेवाएं";
        if(subtitle) subtitle.innerText = "हम प्रदान करते हैं मजबूत, टिकाऊ और आधुनिक फैब्रिकेशन व वुडन वर्क।";
    }
}