const btn = [
  document.getElementById("btnHome"),
  document.getElementById("btnSobre"),
  document.getElementById("btnProjeto"),
  document.getElementById("btnContato")
]

const pages = [
  document.getElementById("homeSection"),
  document.getElementById("sobreSection"),
  document.getElementById("projetosSection"),
  document.getElementById("contatoSection")
]

function resetar() {
  pages.forEach(page => page.classList.remove("displayFlex"))
  btn.forEach(button => button.classList.remove("active"))
}

function navegar(index) {
  resetar()
  btn[index].classList.add("active")
  pages[index].classList.add("displayFlex")
}

// Página inicial (Inicializa a pagina homeSection)
navegar(0) 


btn.forEach((buttons, index) => {
  buttons.addEventListener("click", () => navegar(index))// o botão que for clicado ira ser feito a função navegar pelo parametro index
})

document.getElementById("logo").addEventListener("click", () => navegar(0))