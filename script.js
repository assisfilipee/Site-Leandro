(() => {
  const header = document.querySelector(".header");
  if (!header) return;

  const update = () => {
    const y = window.scrollY || document.documentElement.scrollTop || 0;

    // mobile responde mais rápido
    const limit = window.innerWidth <= 768 ? 10 : 50;

    header.classList.toggle("is-scrolled", y > limit);
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();


(() => {
  const videos = Array.from(document.querySelectorAll(".ig-card--video video.ig-media"));
  if (!videos.length) return;

  // autoplay só quando visível (economiza bateria e CPU)
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const v = entry.target;
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    },
    { threshold: 0.35 }
  );

  videos.forEach((v) => io.observe(v));

  // toggle botão
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-video-toggle]");
    if (!btn) return;

    const media = btn.closest(".ig-card__media");
    const v = media ? media.querySelector("video.ig-media") : null;
    if (!v) return;

    if (v.paused) {
      v.play().catch(() => {});
      btn.textContent = "❚❚";
    } else {
      v.pause();
      btn.textContent = "▶";
    }
  });
})();
