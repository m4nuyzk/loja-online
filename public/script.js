let carrinho = [];

let total = 0;

function adicionarCarrinho(nome, preco) {

    carrinho.push({ nome, preco });

    total += preco;

    atualizarCarrinho();

}

function atualizarCarrinho() {

    const lista = document.getElementById("cart-items");

    const totalText = document.getElementById("total");

    const contador = document.getElementById("cart-count");

    lista.innerHTML = "";

    carrinho.forEach(item => {

        const li = document.createElement("li");

        li.innerHTML = `${item.nome} - R$ ${item.preco.toFixed(2)}`;

        lista.appendChild(li);

    });

    totalText.innerHTML = `Total: R$ ${total.toFixed(2)}`;

    contador.innerHTML = carrinho.length;

}

function abrirCarrinho() {A

    document.getElementById("cartModal").style.display = "flex";

}

function fecharCarrinho() {

    document.getElementById("cartModal").style.display = "none";

}

function finalizarCompra() {

    const metodo = document.getElementById("paymentMethod").value;

    alert(`Compra finalizada com sucesso!\nPagamento via: ${metodo}`);

    carrinho = [];

    total = 0;

    atualizarCarrinho();

    fecharCarrinho();

}