const api = "http://localhost:8080"

const params =
    new URLSearchParams(window.location.search)

const idProduto =
    params.get("id")

async function enviarPedido() {

    const nome =
        document.getElementById("nome").value

    const telefone =
        document.getElementById("telefone").value

    const email =
        document.getElementById("email").value

    const data =
        document.getElementById("data").value

    const observacao =
        document.getElementById("observacao").value

    if (
        nome === "" ||
        telefone === "" ||
        email === "" ||
        data === ""
    ) {
        alert("Preencha todos os campos!")
        return
    }

    const pedido = {

        nome_cliente: nome,

        telefone: telefone,

        email: email,

        data_entrega: data,

        observacao: observacao,

        id_produto: idProduto
    }

    const response =
        await fetch(`${api}/pedido`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(pedido)
        })

    const resultado =
        await response.json()

  alert(resultado)

window.location.href = "index.html"

alert(resultado)

setTimeout(() => {

    window.location.href =
    "index.html"

}, 1000)

function voltar() {

    window.location.href = "index.html"
}
}