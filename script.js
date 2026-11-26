async function buscarPersonagem() {

    let nome = document.getElementById("nome").value;

    let resultado = document.getElementById("resultado");

    if (nome == "") {
        resultado.innerHTML = "Digite o nome de um personagem!";
        return;
    }

    try {

        let resposta = await fetch("https://dragonball-api.com/api/characters?name=" + nome);

        let dados = await resposta.json();

        if (dados.length == 0) {
            resultado.innerHTML = "Personagem não encontrado!";
            return;
        }

        let personagem = dados[0];

        resultado.innerHTML = `
            <h2>${personagem.name}</h2>

            <img src="${personagem.image}" alt="${personagem.name}">

            <p><strong>Gênero:</strong> ${personagem.gender}</p>

            <p><strong>KI:</strong> ${personagem.ki}</p>

            <p><strong>MAX KI:</strong> ${personagem.maxKi}</p>

            <p><strong>Raça:</strong> ${personagem.race}</p>

            <p><strong>Afiliação:</strong> ${personagem.affiliation}</p>
        `;

    } catch (erro) {

        resultado.innerHTML = "Erro ao buscar personagem!";

        console.log(erro);
    }
}
