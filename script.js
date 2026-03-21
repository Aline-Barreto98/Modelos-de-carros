// Seleciona a imagem no HTML pelo ID
const imagemCarro = document.getElementById('foto-carro');

function carregarFoto() {

    imagemCarro.src = "https://loremflickr.com/800/600/car";
}
// Executa a função assim que a página abre
carregarFoto();