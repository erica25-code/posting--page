// selecionando elementos do HTML

const form = document.querySelector('#form-post')

const titulo = document.querySelector('#titulo')

const conteudo = document.querySelector('#conteudo')

const tituloRenderizar = document.querySelector('#renderizador-titulo')

const conteudoRenderizar = document.querySelector('#renderizador-conteudo')


// evento submit

form.addEventListener('submit', function(event){

// impede o recarregamento da página

event.preventDefault()


// criando objeto que será enviado para API

const data = {

title: titulo.value,

body: conteudo.value,

userId: 1

}


// requisição para API

fetch("https://jsonplaceholder.typicode.com/posts", {

method: "POST",

body: JSON.stringify(data),

headers: {

"Content-type": "application/json; charset=UTF-8"

}

})

.then(response => response.json())

.then(data => {


// renderização do post

tituloRenderizar.innerHTML = data.title

conteudoRenderizar.innerHTML = data.body

})

})