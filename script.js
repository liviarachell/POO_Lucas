class Produto{
    constructor(){
        this.nomeDisplay = document.querySelector('#card-nome');
        this.previw = document.querySelector('#card-preview');
        this.estaAtivo = true; // modo de edição: ativo por padrão
        // aplica estado inicial de borda
        this._atualizarBorda();
    }

    atualizarTexto(novoTexto){
        this.nomeDisplay.innerText = novoTexto;
    }

    mudarCor(novaCor){
        this.previw.style.backgroundColor = novaCor;
    }

    alternarStatus(){
        this.estaAtivo = !this.estaAtivo;
        this._atualizarBorda();
    }

    _atualizarBorda(){
        if(!this.previw) return;
        this.previw.classList.remove('ativo','inativo');
        if(this.estaAtivo){
            this.previw.classList.add('ativo');
        } else {
            this.previw.classList.add('inativo');
        }
    }
}

const produto = new Produto();
document.querySelector('#in-nome').addEventListener('input', (event) => {
    produto.atualizarTexto(event.target.value);
});

document.querySelector('#in-cor').addEventListener('input', (event) => {
    produto.mudarCor(event.target.value);
});

// Ao clicar com o botão direito no preview, alterna o status e impede o menu padrão
document.querySelector('#card-preview').addEventListener('contextmenu', (event) => {
    event.preventDefault();
    produto.alternarStatus();
});

//