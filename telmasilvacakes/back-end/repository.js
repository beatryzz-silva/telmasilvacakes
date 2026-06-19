export class ProdutoRepository {

    constructor(database){
        this.database = database
    }

    async getProdutos(){
        const sql = "select * from produtos order by id"
        const result = await this.database.query(sql)

        return result.rows
    }

    async getBolos(){
        const sql = "select * from produtos where categoria = 'Bolo' order by id"
        const result = await this.database.query(sql)

        return result.rows
    }

    async getTortas(){
        const sql = "select * from produtos where categoria = 'Torta' order by id"
        const result = await this.database.query(sql)

        return result.rows
    }

    async getProdutoById(id){
        const sql = "select * from produtos where id = $1"
        const result = await this.database.query(sql, [id])

        return result.rows
    }

    async fazerPedido(data){
        const sql = `
        insert into pedidos(
            nome_cliente,
            telefone,
            email,
            data_entrega,
            observacao,
            id_produto
        )
        values($1, $2, $3, $4, $5, $6)
        `

        const values = [
            data.nome_cliente,
            data.telefone,
            data.email,
            data.data_entrega,
            data.observacao,
            data.id_produto
        ]

        await this.database.query(sql, values)
    }
}
