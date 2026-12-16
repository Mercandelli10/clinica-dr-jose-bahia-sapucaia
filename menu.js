/* Menu hambúrguer (celular) */
(() => {
  const botao = document.querySelector(".hamburguer");
  const menu = document.getElementById("menu-principal");
  if (!botao || !menu) return;
  const fechar = () => {
    menu.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-label", "Abrir menu");
  };
  botao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fechar));
  addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });
  addEventListener("resize", () => { if (innerWidth > 1020) fechar(); });
})();
