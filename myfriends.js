function spawnStars() {
  document.querySelectorAll(".star, .pink-stars").forEach(el => el.remove());

  // White stars
  for (let i = 0; i < 400; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.top = `${Math.random() * document.body.scrollHeight}px`;
    star.style.left = `${Math.random() * window.innerWidth}px`;
    star.style.animationDuration = `${Math.random() * 3 + 1}s`;
    document.body.appendChild(star);
  }

  // Pink stars
  for (let i = 0; i < 200; i++) {
    const pinkStar = document.createElement("div");
    pinkStar.classList.add("pink-stars");
    pinkStar.style.top = `${Math.random() * document.body.scrollHeight}px`;
    pinkStar.style.left = `${Math.random() * window.innerWidth}px`;
    pinkStar.style.animationDuration = `${Math.random() * 3 + 1}s`;
    document.body.appendChild(pinkStar);
  }
}

window.onload = spawnStars;
window.onresize = spawnStars; // re-spawn stars if window size changes
