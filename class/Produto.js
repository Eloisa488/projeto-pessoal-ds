class Produto {
    constructor(nome, preco, quantidade) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }

    estaDisponivel() {
        return this.quantidade > 0;
    }

    exibirInfo() {
        console.log(`Produto: ${this.nome}`);
        console.log(`Preço: R$ ${this.preco.toFixed(2)}`);
        console.log(`Quantidade em estoque: ${this.quantidade}`);
    }

    vender(unidades) {
        if (unidades <= this.quantidade) {
            this.quantidade -= unidades;
            console.log(`Venda realizada: ${unidades} unidade(s) de ${this.nome}`);
        } else {
            console.log(`Estoque insuficiente para vender ${unidades} unidade(s) de ${this.nome}`);
        }
    }
}
module.exports = Produto;


if (require.main === module) {
    const produto1 = new Produto("Paracetamol", 8.50, 10);

    produto1.vender(5);   
    produto1.vender(5);
    produto1.vender(1);
}
