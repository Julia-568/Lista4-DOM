document.getElementById('btnContar').addEventListener('click', function() {
    var cursos = document.getElementById('tecnologias').children.length;

    document.getElementById('resultado').value = cursos;
});