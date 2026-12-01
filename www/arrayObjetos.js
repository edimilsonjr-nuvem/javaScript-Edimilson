let livros = [
    { titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", ano: 1954 },
    { titulo: "1984", autor: "George Orwell", ano: 1949 },
    { titulo: "Sapiens", autor: "Yuval Noah Harari", ano: 2011 }
]

console.log(livros[0].titulo)

livros.forEach(livro => console.log(livro.titulo))

let recentes = livros.filter(livro => livro.ano > 2010)
console.log(recentes)