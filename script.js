document.addEventListener("DOMContentLoaded", function() {
    //todo
})
function showLove(){
    pulseheart();
    createconfetti();
    alert("I love you!Happy Valentine's Day!");
}
function pulseheart(){
    const heart = document.getElementById("heart");
    heart.style.transform="scale(1.2)";
    setTimeout(() => {
        heart.style.transform="scale(1)";
    }, 300);
}
function createconfetti(){
    const confettiContainer = document.createElement("div");
    confettiContainer.className="confetti";
    document.body.appendChild(confettiContainer);
    setTimeout(() => {
    confettiContainer.remove();
    }, 3000);
    }
function startCountdown(){
    const countdownElement = document.getElementById("countdown");
    const ValentinesDay = new Date("February 14, 2024 00:00:00").getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = ValentinesDay - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    
        if (distance < 0) {
            countdownElement.innerHTML = "Happy Valentine's Day!";
    }
setInterval(updateCountdown, 1000);
    }}