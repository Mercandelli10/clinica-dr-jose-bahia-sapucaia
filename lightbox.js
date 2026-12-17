/* Lightbox: clique numa foto para vê-la em alta */
(() => {
  const seletor = ".galeria img, .hero-foto img, .collage-main, .collage-small, .foto-simples img, img.pro-foto, .card-curso-img img";
  const fotos = [...document.querySelectorAll(seletor)];
  if (!fotos.length) return;

  const caixa = document.createElement("div");
  caixa.className = "lightbox";
  caixa.setAttribute("role", "dialog");
  caixa.setAttribute("aria-label", "Imagem ampliada");
  caixa.innerHTML = '<button type="button" class="lightbox-fechar" aria-label="Fechar imagem">&times;</button><img alt="">';
  document.body.appendChild(caixa);
  const ampliada = caixa.querySelector("img");

  const fechar = () => {
    caixa.classList.remove("aberta");
    document.body.style.overflow = "";
    ampliada.removeAttribute("src");
  };
  caixa.addEventListener("click", fechar);
  addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });

  fotos.forEach((img) => {
    img.addEventListener("click", () => {
      ampliada.src = img.srcset ? img.srcset.split(",").pop().trim().split(" ")[0] : (img.currentSrc || img.src);
      ampliada.alt = img.alt || "";
      caixa.classList.add("aberta");
      document.body.style.overflow = "hidden";
    });
  });
})();
