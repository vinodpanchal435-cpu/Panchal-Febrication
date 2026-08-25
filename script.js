document.addEventListener("DOMContentLoaded", function () {
    // Defaults
    const DEFAULT_ADMIN_ID = "admin";
    const DEFAULT_ADMIN_PASS = "angel123";
    const DEFAULT_PROFILE = "https://via.placeholder.com/150";
    const DEFAULT_HERO_BG = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80";
    
    const DEFAULT_RATES = [
        { service: "Smart / Digital Lock Fitting", price: "₹ 800 - ₹ 1500" },
        { service: "Mortise Lock Fitting (Marble/Granite)", price: "₹ 500 - ₹ 900" },
        { service: "Handle Lock Fitting", price: "₹ 350 - ₹ 600" },
        { service: "Door & Window Grill Fitting", price: "कार्य के अनुसार (Contact for Quote)" }
    ];

    const DEFAULT_PHOTOS = [
        { src: "https://via.placeholder.com/300x200?text=Smart+Lock+Fitting", title: "स्मार्ट लॉक फिटिंग (वैशाली नगर)" },
        { src: "https://via.placeholder.com/300x200?text=Mortise+Lock", title: "मोर्टिस लॉक फिटिंग (मानसरोवर)" }
    ];

    // Elements
    const ownerImg = document.getElementById("ownerImg");
    const heroSection = document.getElementById("heroSection");
    const rateTableBody = document.getElementById("rateTableBody");
    const galleryGrid = document.getElementById("galleryGrid");

    const openLoginModalBtn = document.getElementById("openLoginModalBtn");
    const loginModal = document.getElementById("loginModal");
    const closeLoginModalBtn = document.getElementById("closeLoginModalBtn");
    const loginBtn = document.getElementById("loginBtn");
    const adminIdInput = document.getElementById("adminId");
    const adminPassInput = document.getElementById("adminPass");
    const loginError = document.getElementById("loginError");

    const adminControlModal = document.getElementById("adminControlModal");
    const closeAdminControlBtn = document.getElementById("closeAdminControlBtn");

    const newServiceTitle = document.getElementById("newServiceTitle");
    const newServicePrice = document.getElementById("newServicePrice");
    const addRateBtn = document.getElementById("addRateBtn");
    const adminRateList = document.getElementById("adminRateList");

    const imageInput = document.getElementById("imageInput");
    const captionInput = document.getElementById("captionInput");
    const submitPhotoBtn = document.getElementById("submitPhotoBtn");
    const adminGalleryPreview = document.getElementById("adminGalleryPreview");

    const newAdminId = document.getElementById("newAdminId");
    const newAdminPass = document.getElementById("newAdminPass");
    const saveCredentialsBtn = document.getElementById("saveCredentialsBtn");

    const profileImgInput = document.getElementById("profileImgInput");
    const saveProfileImgBtn = document.getElementById("saveProfileImgBtn");

    const heroBgInput = document.getElementById("heroBgInput");
    const saveHeroBgBtn = document.getElementById("saveHeroBgBtn");
    const resetDefaultsBtn = document.getElementById("resetDefaultsBtn");

    let isLoggedIn = false;

    // Retrieve Admin Credentials
    function getAdminCredentials() {
        return {
            id: localStorage.getItem("alf_admin_id") || DEFAULT_ADMIN_ID,
            pass: localStorage.getItem("alf_admin_pass") || DEFAULT_ADMIN_PASS
        };
    }

    // Initialize Site Data
    function initSiteData() {
        ownerImg.src = localStorage.getItem("alf_owner_img") || DEFAULT_PROFILE;

        const savedHeroBg = localStorage.getItem("alf_hero_bg") || DEFAULT_HERO_BG;
        heroSection.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.9)), url('${savedHeroBg}')`;

        loadRateList();
        loadGallery();
    }

    // 1. Load & Render Rate List
    function loadRateList() {
        rateTableBody.innerHTML = "";
        adminRateList.innerHTML = "";

        let rates = JSON.parse(localStorage.getItem("alf_rate_list")) || DEFAULT_RATES;

        rates.forEach((item, index) => {
            // Main Website Table Row
            const tr = document.createElement("tr");
            tr.innerHTML = `<td>${item.service}</td><td>${item.price}</td>`;
            rateTableBody.appendChild(tr);

            // Admin Panel Item Row
            const adminRow = document.createElement("div");
            adminRow.className = "admin-item-row";
            adminRow.innerHTML = `
                <span><strong>${item.service}:</strong> ${item.price}</span>
                <button class="btn-del-mini" onclick="deleteRate(${index})"><i class="fa-solid fa-trash"></i></button>
            `;
            adminRateList.appendChild(adminRow);
        });
    }

    // Add New Rate
    addRateBtn.addEventListener("click", function () {
        const title = newServiceTitle.value.trim();
        const price = newServicePrice.value.trim();

        if (title && price) {
            let rates = JSON.parse(localStorage.getItem("alf_rate_list")) || DEFAULT_RATES;
            rates.push({ service: title, price: price });
            localStorage.setItem("alf_rate_list", JSON.stringify(rates));

            loadRateList();
            newServiceTitle.value = "";
            newServicePrice.value = "";
            alert("Naya Rate Safaltapoorvak Add Ho Gaya!");
        } else {
            alert("Kripya Service Name aur Price dono darj karein!");
        }
    });

    // Delete Rate (Global function for inline onclick)
    window.deleteRate = function (index) {
        let rates = JSON.parse(localStorage.getItem("alf_rate_list")) || DEFAULT_RATES;
        rates.splice(index, 1);
        localStorage.setItem("alf_rate_list", JSON.stringify(rates));
        loadRateList();
    };

    // 2. Load & Render Gallery
    function loadGallery() {
        galleryGrid.innerHTML = "";
        adminGalleryPreview.innerHTML = "";

        let savedPhotos = JSON.parse(localStorage.getItem("alf_gallery")) || DEFAULT_PHOTOS;

        savedPhotos.forEach((item, index) => {
            // Main Website Gallery Card
            const card = document.createElement("div");
            card.className = "gallery-item";
            card.innerHTML = `<img src="${item.src}" alt="${item.title}"><p>${item.title}</p>`;
            galleryGrid.appendChild(card);

            // Admin Panel Gallery Thumbnail
            const thumb = document.createElement("div");
            thumb.className = "admin-thumb";
            thumb.innerHTML = `
                <img src="${item.src}" alt="${item.title}">
                <button onclick="deleteGalleryPhoto(${index})">&times;</button>
            `;
            adminGalleryPreview.appendChild(thumb);
        });
    }

    // Upload Gallery Photo
    submitPhotoBtn.addEventListener("click", function () {
        const file = imageInput.files[0];
        const caption = captionInput.value.trim() || "ताज़ा कार्य";

        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                const newPhoto = { src: e.target.result, title: caption };
                let savedPhotos = JSON.parse(localStorage.getItem("alf_gallery")) || DEFAULT_PHOTOS;
                savedPhotos.unshift(newPhoto);
                localStorage.setItem("alf_gallery", JSON.stringify(savedPhotos));
                
                loadGallery();
                imageInput.value = "";
                captionInput.value = "";
                alert("Gallery Photo Publish Ho Gayi!");
            };
            reader.readAsDataURL(file);
        } else {
            alert("Kripya photo select karein!");
        }
    });

    // Delete Gallery Photo (Global function)
    window.deleteGalleryPhoto = function (index) {
        let savedPhotos = JSON.parse(localStorage.getItem("alf_gallery")) || DEFAULT_PHOTOS;
        savedPhotos.splice(index, 1);
        localStorage.setItem("alf_gallery", JSON.stringify(savedPhotos));
        loadGallery();
    };

    // Modal Controls
    openLoginModalBtn.addEventListener("click", () => {
        if (isLoggedIn) {
            adminControlModal.classList.remove("hidden");
        } else {
            loginModal.classList.remove("hidden");
        }
    });

    closeLoginModalBtn.addEventListener("click", () => loginModal.classList.add("hidden"));
    closeAdminControlBtn.addEventListener("click", () => adminControlModal.classList.add("hidden"));

    // Admin Login Authentication
    loginBtn.addEventListener("click", function () {
        const currentCreds = getAdminCredentials();
        if (adminIdInput.value === currentCreds.id && adminPassInput.value === currentCreds.pass) {
            isLoggedIn = true;
            loginModal.classList.add("hidden");
            loginError.classList.add("hidden");
            openLoginModalBtn.innerHTML = `<i class="fa-solid fa-sliders"></i> Admin Control`;
            adminControlModal.classList.remove("hidden");
            alert("Admin Login Successful!");
        } else {
            loginError.classList.remove("hidden");
        }
    });

    // Save New Admin Credentials
    saveCredentialsBtn.addEventListener("click", function () {
        const idVal = newAdminId.value.trim();
        const passVal = newAdminPass.value.trim();

        if (idVal && passVal) {
            localStorage.setItem("alf_admin_id", idVal);
            localStorage.setItem("alf_admin_pass", passVal);
            alert("Admin ID aur Password badal diya gaya hai!");
            newAdminId.value = "";
            newAdminPass.value = "";
        } else {
            alert("Kripya naya Admin ID aur Password dono bharein!");
        }
    });

    // Change Owner Profile Image
    saveProfileImgBtn.addEventListener("click", function () {
        const file = profileImgInput.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                localStorage.setItem("alf_owner_img", e.target.result);
                ownerImg.src = e.target.result;
                alert("Owner Profile Picture Updated!");
            };
            reader.readAsDataURL(file);
        } else {
            alert("Kripya photo select karein!");
        }
    });

    // Change Hero Background
    saveHeroBgBtn.addEventListener("click", function () {
        const file = heroBgInput.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                localStorage.setItem("alf_hero_bg", e.target.result);
                heroSection.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.9)), url('${e.target.result}')`;
                alert("Hero Background Image Updated!");
            };
            reader.readAsDataURL(file);
        } else {
            alert("Kripya background photo select karein!");
        }
    });

    // Reset All Data
    resetDefaultsBtn.addEventListener("click", function () {
        if (confirm("Kya aap sabhi custom rates, photos aur credentials ko reset karna chahte hain?")) {
            localStorage.clear();
            initSiteData();
            alert("Pura Data Reset Ho Gaya Hai! (Default ID: admin / Pass: angel123)");
        }
    });

    // Customer WhatsApp Q&A
    document.getElementById("questionForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("custName").value;
        const q = document.getElementById("custQuestion").value;
        const msg = encodeURIComponent(`Hello Angel Lock Fitting, Mera Name ${name} hai. Mera sawal: ${q}`);
        window.open(`https://wa.me/919799420192?text=${msg}`, "_blank");
    });

    initSiteData();
});