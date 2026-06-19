import { database } from "./database.js"
import { ProdutoRepository } from "./repository.js"

const produtoRep = new ProdutoRepository(database)

export async function getProdutos(request, response){
    const result = await produtoRep.getProdutos()

    response.status(200).json(result)
}

export async function getBolos(request, response){
    const result = await produtoRep.getBolos()

    response.status(200).json(result)
}

export async function getTortas(request, response){
    const result = await produtoRep.getTortas()

    response.status(200).json(result)
}

export async function getProdutoById(request, response){
    const id = request.params.id

    const result = await produtoRep.getProdutoById(id)

    response.status(200).json(result)
}

export async function fazerPedido(request, response){
    const data = request.body

    await produtoRep.fazerPedido(data)

    response.status(201).json("Pedido cadastrado com sucesso!")
}