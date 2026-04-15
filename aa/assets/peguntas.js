function adicionarNovoCartao() {
        let campoCategoria = document.getElementById('categoria');
        let campoPergunta = document.getElementById('pergunta');
        let campoResposta = document.getElementById('resposta');

        criarcartao(campoCategoria.value, campoPergunta.value, campoResposta.value);

        campoCategoria.value = "";
        campoPergunta.value = "";
        campoResposta.value = "";
    }