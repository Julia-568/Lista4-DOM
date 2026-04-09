document.getElementById('btnRemover').addEventListener('click', function(){
    let lista = document.getElementById('listaRemover');

    document.removeChild(lista.lastElementChild);
});