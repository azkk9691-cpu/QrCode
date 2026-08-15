// ================================
// ELEMENTS
// ================================

const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const websiteInput = document.getElementById("website");
const emailInput = document.getElementById("email");
const jobInput = document.getElementById("job");
const addressInput = document.getElementById("address");

const qrContainer = document.getElementById("qrcode");
const vcardPreview = document.getElementById("vcardPreview");


// ================================
// CREATE VCARD
// ================================

function createVCard() {

    const name =
        nameInput.value.trim() || "Ivan Petrov";

    const phone =
        phoneInput.value.trim() || "+7 999 123-45-67";

    const website =
        websiteInput.value.trim() || "https://example.com";

    const email =
        emailInput.value.trim() || "ivan@example.com";

    const job =
        jobInput.value.trim() || "IT-специалист";

    const address =
        addressInput.value.trim() || "Москва, Россия";


    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${name}
TEL:${phone}
URL:${website}
EMAIL:${email}
TITLE:${job}
ADR:${address}
END:VCARD`;

    return vcard;
}


// ================================
// GENERATE QR
// ================================

function generateQR() {

    const name = nameInput.value.trim();

    if (!name) {

        alert("Iltimos, ismingizni kiriting!");

        nameInput.focus();

        return;
    }


    const vcard = createVCard();


    // Eski QR ni o'chirish
    qrContainer.innerHTML = "";


    // Yangi QR yaratish
    new QRCode(qrContainer, {

        text: vcard,

        width: 300,

        height: 300,

        colorDark: "#000000",

        colorLight: "#ffffff",

        correctLevel: QRCode.CorrectLevel.H

    });


    // vCard ko'rsatish
    vcardPreview.textContent = vcard;


    // Telefon preview
    updatePhone();
}


// ================================
// UPDATE PHONE
// ================================

function updatePhone() {

    const name =
        nameInput.value.trim() || "Иван Петров";

    const phone =
        phoneInput.value.trim() || "+7 999 123-45-67";

    const email =
        emailInput.value.trim() || "ivan@example.com";

    const website =
        websiteInput.value.trim() || "https://example.com";

    const address =
        addressInput.value.trim() || "Москва, Россия";

    const job =
        jobInput.value.trim() || "IT-специалист";


    document.getElementById("phoneName").textContent =
        name;

    document.getElementById("phoneNumber").textContent =
        phone;

    document.getElementById("phoneEmail").textContent =
        email;

    document.getElementById("phoneWebsite").textContent =
        website;

    document.getElementById("phoneAddress").textContent =
        address;

    document.getElementById("phoneJob").textContent =
        job;
}


// ================================
// DOWNLOAD QR PNG
// ================================

function downloadQR() {

    const canvas =
        qrContainer.querySelector("canvas");

    const image =
        qrContainer.querySelector("img");


    if (!canvas && !image) {

        alert(
            "Avval QR-kodni generatsiya qiling!"
        );

        return;
    }


    const link =
        document.createElement("a");

    link.download =
        "qr-vizitka.png";


    if (canvas) {

        link.href =
            canvas.toDataURL("image/png");

    } else {

        link.href =
            image.src;
    }


    link.click();
}


// ================================
// SHARE
// ================================

async function shareQR() {

    const name =
        nameInput.value.trim() || "QR Vizitka";

    const vcard =
        createVCard();


    if (navigator.share) {

        try {

            await navigator.share({

                title: `QR-vizitka — ${name}`,

                text:
                    "Mening QR-vizitkam orqali kontaktimni saqlang.",

            });

        } catch (error) {

            console.log(
                "Share cancelled"
            );

        }

    } else {

        // Web Share ishlamasa vCard ni clipboard'ga nusxalash

        try {

            await navigator.clipboard.writeText(vcard);

            alert(
                "vCard ma'lumotlari clipboard'ga nusxalandi!"
            );

        } catch (error) {

            alert(
                "Bu brauzerda Share funksiyasi mavjud emas."
            );

        }

    }
}


// ================================
// REAL-TIME PHONE PREVIEW
// ================================

const inputs = [
    nameInput,
    phoneInput,
    websiteInput,
    emailInput,
    jobInput,
    addressInput
];


inputs.forEach(input => {

    input.addEventListener(
        "input",
        updatePhone
    );

});


// ================================
// DEMO DATA
// ================================

nameInput.value =
    "Иван Петров";

phoneInput.value =
    "+7 999 123-45-67";

websiteInput.value =
    "https://example.com";

emailInput.value =
    "ivan@example.com";

jobInput.value =
    "IT-специалист";

addressInput.value =
    "Москва, Россия";


// Boshlang'ich QR
generateQR();