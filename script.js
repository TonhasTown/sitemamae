document.addEventListener("DOMContentLoaded", () => {
  /*
   * Desativa completamente as animações contínuas
   * responsáveis pela tremedeira dos elementos.
   */
  const styleFix = document.createElement("style");

  styleFix.textContent = `
    .doodle,
    .floating-tag,
    .contact-decoration,
    .hero-orbit,
    .orbit-one,
    .orbit-two,
    .blob,
    .blob-back,
    .blob-main,
    .portrait-card,
    .stamp,
    .brand-mark,
    .card-icon,
    img {
      animation: none !important;
    }

    .doodle,
    .floating-tag,
    .contact-decoration {
      transform: none !important;
    }

    .hero-art img,
    .portrait-card img,
    .about-frame img,
    .gallery-item img {
      transform: none !important;
      will-change: auto !important;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }

    .cursor-glow {
      display: none !important;
    }
  `;

  document.head.appendChild(styleFix);

  const progressBar = document.querySelector(".scroll-progress");
  const header = document.querySelector(".site-header");

  /*
   * Atualiza a barra de progresso sem causar repinturas excessivas.
   */
  let scrollTicking = false;

  function updateScroll() {
    if (scrollTicking) return;

    scrollTicking = true;

    requestAnimationFrame(() => {
      const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const scrollTop = window.scrollY;

      const progress =
        pageHeight > 0
          ? (scrollTop / pageHeight) * 100
          : 0;

      if (progressBar) {
        progressBar.style.width = `${progress}%`;
      }

      if (header) {
        header.classList.toggle("is-scrolled", scrollTop > 30);
      }

      scrollTicking = false;
    });
  }

  window.addEventListener("scroll", updateScroll, {
    passive: true
  });

  updateScroll();

  /*
   * Mantém apenas o fade-in dos elementos ao entrar na tela.
   */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });
  }

  /*
   * Navegação suave entre as seções.
   */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
});