/* ============================================
   BACKGROUND EFFECTS - Stars & Shooting Stars
   Night Road Trip Theme
   ============================================ */

(function () {
  var starsLayer = document.getElementById("starsLayer");
  var shootingLayer = document.getElementById("shootingStarsLayer");

  // --- Twinkling stars ---
  var STAR_COUNT = 60;
  for (var i = 0; i < STAR_COUNT; i++) {
    var star = document.createElement("div");
    star.className = "star" + (Math.random() > 0.8 ? " big" : "");
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 45 + "%";
    star.style.setProperty("--dur", (2 + Math.random() * 4) + "s");
    star.style.animationDelay = (Math.random() * 5) + "s";
    starsLayer.appendChild(star);
  }

  // --- Shooting stars ---
  var SHOOTING_COUNT = 5;
  for (var j = 0; j < SHOOTING_COUNT; j++) {
    var shoot = document.createElement("div");
    shoot.className = "shooting-star";
    shoot.style.left = (10 + Math.random() * 70) + "%";
    shoot.style.top = (3 + Math.random() * 25) + "%";
    shoot.style.setProperty("--shoot-dur", (4 + Math.random() * 6) + "s");
    shoot.style.setProperty("--shoot-delay", (j * 3 + Math.random() * 5) + "s");
    shoot.style.width = (50 + Math.random() * 60) + "px";
    shootingLayer.appendChild(shoot);
  }
})();
