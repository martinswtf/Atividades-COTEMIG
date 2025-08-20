const abrirBtn = document.getElementById("abrirpopup");
const fecharBtn = document.getElementById("sair");
const popup = document.getElementById("popup");



abrirBtn.addEventListener("click", () => {
    popup.style.display = "flex";
});
fecharBtn.addEventListener("click", () =>
{
    popup.style.display = "none";
}
)
window.addEventListener("click", (event) => {
    if(
        event.target === popup ) {
            popup.style.display ="none";
        }
}

)
const abrirBar = document.getElementById("abrirbusca");
const pesquisa = document.getElementById("pesquisa");
const fecharpsq = document.getElementById("sairpsq");
 

abrirBar.addEventListener("click", () => {
    pesquisa.style.display = "grid";
});

fecharpsq.addEventListener("click", () => {
    pesquisa.style.display = "none";
});


