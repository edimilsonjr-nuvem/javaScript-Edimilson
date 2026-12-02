let produto = {
    id: 101,
    nome: "Teclado",
    preco: 150.00,
    estoque: 8,
    categoria: "Periféricos",
}

console.log("Preço total em estoque: R$" + (produto.preco * produto.estoque) + "\n")

console.log(produto.nome + " - R$" + produto.preco + " - Estoque: " + produto.estoque + "\n")

const produtoAtualizado = {
    ...produto,
    estoque: 6
}

console.log(produtoAtualizado.nome + " - R$" + produtoAtualizado.preco + " - Estoque: " + produtoAtualizado.estoque + "\n")

if (produto.estoque > 0) {
    console.log("Produto disponível")
} else {
    console.log("Produto esgotado")
}