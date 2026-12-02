let cliente = {
    id: 1,
    nome: "Carlos Oliveira",
    endereco: {
        rua: "25 de Março",
        numero: 123,
        cidade: "São Paulo",
    },
    interesses: ["Tecnologia", "Esportes", "Música"]
}

console.log("Sua cidade: " + cliente.endereco.cidade + "\n")

console.log("Seu primeiro interesse: " + cliente.interesses[0] + "\n")

const cidadeAtualizado = {
    ...cliente,
    endereco: {
        ...cliente.endereco,
        cidade: "Rio de Janeiro"
    }
}

console.log("Cidade atualizada: " + cidadeAtualizado.endereco.cidade + "\n")

console.log ("Seus interesses: " + cliente.interesses.join(", ") + "\n")