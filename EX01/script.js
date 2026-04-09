document.getElementById("btnExibir").addEventListener("click", function(){

    var todosItens = document.querySelectorAll('li');
    var texto = [];
    todosItens.forEach(function (listaTecnologia){
        texto.push(listaTecnologia.textContent);
    })
    document.getElementById("resultado").value = texto.join(', ');
});