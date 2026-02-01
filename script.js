function startSurprise() {
  // play music (mobile-safe: after click)
  const music = document.getElementById("music");
  if (music) music.play();

  // show surprise
  document.getElementById("surprise").style.display = "block";

  // show love question after delay
  setTimeout(() => {
    document.getElementById("love").style.display = "block";
  }, 1200);
}

// NO button moves
function moveNo() {
  const noBtn = document.getElementById("noBtn");
  const x = Math.random() * 150;
  const y = Math.random() * 40;
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

// YES button
function yesClicked() {
  document.getElementById("final").style.display = "block";
}

// days counter
window.onload = function () {
  const startDate = new Date("2022-11-22");
  const today = new Date();
  const diffDays = Math.floor((today - startDate) / (1000*60*60*24));
  document.getElementById("days").innerHTML =
    "We have been together for " + diffDays + " days 💕";
};