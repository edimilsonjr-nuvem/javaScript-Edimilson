const produtos = [
  { id: 1, nome: "Mouse sem fio", categoria: "Periféricos", preco: 89.90, estoque: 15, ativo: true },
  { id: 2, nome: "Teclado mecânico", categoria: "Periféricos", preco: 249.90, estoque: 8, ativo: true },
  { id: 3, nome: "Monitor 24 polegadas", categoria: "Monitores", preco: 799.90, estoque: 5, ativo: true },
  { id: 4, nome: "Cabo HDMI", categoria: "Acessórios", preco: 29.90, estoque: 0, ativo: true },
  { id: 5, nome: "Headset USB", categoria: "Áudio", preco: 159.90, estoque: 12, ativo: true },
  { id: 6, nome: "Webcam HD", categoria: "Periféricos", preco: 189.90, estoque: 0, ativo: false },
  { id: 7, nome: "Monitor 27 polegadas", categoria: "Monitores", preco: 1199.90, estoque: 3, ativo: true },
  { id: 8, nome: "Caixa de som", categoria: "Áudio", preco: 119.90, estoque: 7, ativo: false },
  { id: 9, nome: "Hub USB", categoria: "Acessórios", preco: 69.90, estoque: 20, ativo: true },
  { id: 10, nome: "Mousepad", categoria: "Acessórios", preco: 24.90, estoque: 25, ativo: true }
];

console.log("Primeiro produto: " + produtos[0].nome + "\n");

console.log("Preço do terceiro produto: R$" + produtos[2].preco.toFixed(2) + "\n");

console.log("Quantidade de produtos: " + produtos.length + "\n");

produtos.forEach(produto => console.log(produto.nome + " - R$" + produto.preco.toFixed(2) + " - Estoque: " + produto.estoque + "\n"));

const categoriaAcessorios = produtos.filter(produto => produto.categoria === "Acessórios");
console.log("Quantidade de produtos da categoria Acessórios: " + categoriaAcessorios.length + "\n")

const produtosPreco = produtos.filter(produto => produto.preco < 100);
console.log("Quantidade de produtos com preço abaixo de R$100: " + produtosPreco.length + "\n");

const estoque = produtos.filter(produto => produto.estoque > 0);
console.log("Quantidade de produtos em estoque: " + estoque.length + "\n");

const estoqueAtivo = produtos.filter(produto => produto.estoque > 0 && produto.ativo);
console.log("Quantidade de produtos em estoque e ativos: " + estoqueAtivo.length + "\n");