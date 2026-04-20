function updateClock() {
    const now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    let greeting = h < 12 ? "Good Morning ☀️" :
                   h < 18 ? "Good Afternoon 🌤️" :
                            "Good Evening 🌙";

    let ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;

    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    const time = `${h}:${m}:${s} ${ampm}`;

    const date = now.toLocaleDateString(undefined, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    document.getElementById("time").textContent = time;
    document.getElementById("date").textContent = date;
    document.getElementById("greeting").textContent = greeting;
}

setInterval(updateClock, 1000);
updateClock();

/* Theme Toggle */
const btn = document.getElementById("toggleBtn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        btn.textContent = "☀️";
    } else {
        btn.textContent = "🌙";
    }
});