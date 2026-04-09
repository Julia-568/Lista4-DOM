document.getElementById('btnAdicionar').addEventListener('click', function(){
    var cursoDigitado = document.getElementById('novoCurso').value;
    var novoItem = document.createElement('li');

    novoItem.textContent = cursoDigitado;
    document.getElementById('lista').appendChild(novoItem);
});