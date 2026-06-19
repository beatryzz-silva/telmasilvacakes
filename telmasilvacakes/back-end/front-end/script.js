const api = "http://localhost:8080"

carregarProdutos()

async function carregarProdutos() {

    const response =
        await fetch(`${api}/produtos`)

    const produtos =
        await response.json()

    mostrarProdutos(produtos)
}

async function carregarBolos() {

    const response =
        await fetch(`${api}/produtos/bolos`)

    const produtos =
        await response.json()

    mostrarProdutos(produtos)
}

async function carregarTortas() {

    const response =
        await fetch(`${api}/produtos/tortas`)

    const produtos =
        await response.json()

    mostrarProdutos(produtos)
}

function mostrarProdutos(produtos) {

    const div =
        document.getElementById("produtos")

    div.innerHTML = ""

    produtos.forEach(produto => {

        div.innerHTML += `

        <div class="card">

            ${produto.id == 1 || produto.id == 10
    ? '<div class="selo destaque">🌸 Destaque</div>'

    : produto.id == 5 || produto.id == 13
    ? '<div class="selo novidade">🌿 Novidade</div>'

    : produto.id == 7 || produto.id == 15
    ? '<div class="selo vendido">⭐ Mais Vendido</div>'

    : ''
}

            <img src="${produto.foto}" alt="${produto.nome}">

            <div class="card-body">

                <h3>${produto.nome}</h3>

                <p>${produto.descricao}</p>

                <div class="preco">
                    R$ ${produto.preco}
                </div>

                <button onclick="encomendar(${produto.id})">
                    Encomendar
                </button>

            </div>

        </div>

        `
    })
}

function encomendar(id) {

    window.location.href =
    `pedido.html?id=${id}`
}

function montarProduto() {

    const massa = document.getElementById("massa").value
    const recheio1 = document.getElementById("recheio1").value
    const recheio2 = document.getElementById("recheio2").value
    const tamanho = document.getElementById("tamanho").value

    const resultado = document.getElementById("resultadoMontagem")

    if (
        massa === "" ||
        recheio1 === "" ||
        recheio2 === "" ||
        tamanho === ""
    ) {

        resultado.innerHTML =
            "Escolha massa, os dois recheios e o tamanho."

        return
    }

    resultado.innerHTML =
        `🍰 Seu pedido: Massa ${massa}, recheios ${recheio1} e ${recheio2}, tamanho ${tamanho}.`
}