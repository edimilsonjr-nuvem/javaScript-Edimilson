const produtos = [
    {id: 1, nome: "Mouse", preco: 80},
    {id: 2, nome: "Teclado", preco: 120},
    {id: 3, nome: "Monitor", preco: 300},
]

const produtoEncotrado = produtos.find(produto => produto.id === 1)
console.log(produtoEncotrado)