import express from "express"
import cors from "cors"

import {
    getProdutos,
    getBolos,
    getTortas,
    getProdutoById,
    fazerPedido
} from "./controller.js"

const server = express()
const PORT = 8080

server.use(cors())
server.use(express.json())

server.get("/produtos", getProdutos)

server.get("/produtos/bolos", getBolos)

server.get("/produtos/tortas", getTortas)

server.get("/produtos/:id", getProdutoById)

server.post("/pedido", fazerPedido)

server.listen(PORT, () => console.log("SERVER ON!"))