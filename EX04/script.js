document.getElementById('btnPrimeiro').addEventListener('click', function(){
    var primeiro = document.getElementsByTagName('li');
    document.getElementById('primeiroItem').value = primeiro[0].textContent;
});

document.getElementById('btnSegundo').addEventListener('click', function(){
    var ultimo = document.getElementsByTagName('li');

    document.getElementById('ultimoItem').value = ultimo[primeiro.length - 1].textContent;
});