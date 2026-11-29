const produtos = [
    {
        id: 1,
        nome: "Cimento II",
        unidade: "Saco de 50 kg",
        preco: 32.90
    },
    {
        id: 2,
        nome: "Piso cerâmica 60 x 60 cm",
        unidade: "m2",
        preco: 49.90
    }
];

const corpoTabela = document.getElementById("lista-produtos");

const formatMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});


function renderizarProduto() {
    corpoTabela.replaceChildren();

    for(const produto of produtos) {
        const linha = document.createElement("tr");

        const colunaNome = document.createElement("td");
        colunaNome.textContent = produto.nome;

        const colunaUnidade = document.createElement("td");
        colunaUnidade.textContent = produto.unidade;

        const colunaPreco = document.createElement("td");
        colunaPreco.textContent = formatMoeda.format(produto.preco);

        linha.append(colunaNome, colunaUnidade, colunaPreco);
        corpoTabela.append(linha);
    }
}

renderizarProduto();

//Add produto

const formulario = document.getElementById("form-produto");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value;
    const unidade = document.getElementById("unidade").value;
    const preco = document.getElementById("preco").valueAsNumber;

    const novoProduto = {
        nome: nome,
        unidade: unidade,
        preco: preco,
    };

    produtos.push(novoProduto);
    renderizarProduto();
    formulario.reset();

});
