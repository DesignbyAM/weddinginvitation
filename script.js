const envelope = document.getElementById("envelope");
const flap = document.getElementById("flap");
const music = document.getElementById("music");
const invitation = document.getElementById("invitationSection");

let opened = false;

envelope.addEventListener("click", () => {

    if (opened) return;
    opened = true;
document.getElementById("tapText").style.display = "none";
    // تشغيل الموسيقى
    music.play().catch(() => {});

    // فتح الغطاء (الختم يتحرك معه لأنه داخل الصورة)
    flap.style.transform = "rotateX(180deg)";

    // تصغير الظرف لإظهار الخلفية
    setTimeout(() => {

        envelope.style.transform =
            "translate(-50%, -50%) scale(0.85)";

    }, 500);

    // إخفاء الظرف
    setTimeout(() => {

        envelope.style.opacity = "0";

    }, 1300);

    // النزول إلى الدعوة
    setTimeout(() => {

        invitation.scrollIntoView({
            behavior: "smooth"
        });

    }, 1800);

});

const targetDate = new Date("2027-02-14T20:00:00");

setInterval(() => {

    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) return;

    document.getElementById("days").textContent =
        Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("hours").textContent =
        Math.floor((diff / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").textContent =
        Math.floor((diff / (1000 * 60)) % 60);

    document.getElementById("seconds").textContent =
        Math.floor((diff / 1000) % 60);

}, 1000);