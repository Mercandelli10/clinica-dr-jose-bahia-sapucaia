/* Blog: abas (Podcast / Cursos / Artigos) e vídeos do YouTube que só carregam ao clicar */
(() => {
  const abas = [...document.querySelectorAll(".aba")];
  const ativar = (aba) => {
    abas.forEach((a) => {
      const on = a === aba;
      a.classList.toggle("ativa", on);
      a.setAttribute("aria-selected", String(on));
      a.tabIndex = on ? 0 : -1;
      document.getElementById(a.getAttribute("aria-controls"))?.classList.toggle("ativo", on);
    });
  };
  abas.forEach((aba, i) => {
    aba.addEventListener("click", () => ativar(aba));
    aba.addEventListener("keydown", (e) => {
      const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!passo) return;
      const prox = abas[(i + passo + abas.length) % abas.length];
      ativar(prox);
      prox.focus();
    });
  });
  document.documentElement.classList.add("js-abas");

  // Aceita o ID puro ou um link completo do YouTube (watch, youtu.be, shorts)
  const idDe = (v) => {
    v = (v || "").trim();
    const m = v.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
    return m ? m[1] : /^[\w-]{11}$/.test(v) ? v : "";
  };
  document.querySelectorAll(".video").forEach((box) => {
    const id = idDe(box.dataset.youtube);
    if (!id) return;
    box.classList.add("video--pronto");
    box.style.backgroundImage = `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`;
    box.setAttribute("role", "button");
    box.setAttribute("tabindex", "0");
    box.setAttribute("aria-label", "Assistir vídeo");
    const tocar = () => {
      box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Vídeo do podcast" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    };
    box.addEventListener("click", tocar, { once: true });
    box.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocar(); } });
  });
})();
/* Artigos: abre o texto completo numa janela */
(() => {
  document.querySelectorAll(".artigo-abrir").forEach((b) => {
    const d = document.getElementById(b.dataset.artigo);
    if (!d || !d.showModal) return;
    const abrir = () => { d.showModal(); document.body.style.overflow = "hidden"; d.scrollTop = 0; };
    b.addEventListener("click", abrir);
    b.closest(".card-artigo")?.addEventListener("click", (e) => { if (e.target !== b) abrir(); });
    d.addEventListener("close", () => { document.body.style.overflow = ""; });
    d.querySelector(".artigo-fechar").addEventListener("click", () => d.close());
    d.addEventListener("click", (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      const fora = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (fora) d.close();
    });
  });
})();
