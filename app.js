let produtoDoCarrinho={};
function adicionar(){
    //recuperar valores nome,quantidade e valor
    let Produto=document.getElementById('produto').value;
    let quantidadeProduto=Number(document.getElementById('quantidade').value);
    //calcular o preço,o  nosso subtotal
    let partes=Produto.split("- R$");
    let nomeProduto=partes[0];
    let valorUnitario=Number(partes[1]);
    if(produtoDoCarrinho[nomeProduto]){
        produtoDoCarrinho[nomeProduto].quantidade += quantidadeProduto;
    }else{
        produtoDoCarrinho[nomeProduto] = {
            quantidade: quantidadeProduto,
            valor: valorUnitario
        };
    }
    atualizarcarrinho()
}
function atualizarcarrinho(){
      //adicionar no carrinho
    let carrinho=document.getElementById('lista-produtos');
     let totalGeral = 0;
          carrinho.innerHTML = "";
       for(let nome in produtoDoCarrinho){
        let item = produtoDoCarrinho[nome];
        let subtotal=item.quantidade*item.valor;
        totalGeral += subtotal;
           carrinho.innerHTML += `
        <section class="carrinho__produtos__produto">
            <span class="texto-azul">${item.quantidade}x</span> 
            ${nome} 
            <span class="texto-azul">R$${subtotal}</span>
        </section>`;
       }
           //atualizar o valor total da compra
        let total=document.getElementById('valor-total');
           total.textContent = `R$${totalGeral}`;
}
function limpar(){
    produtoDoCarrinho={};
        atualizarcarrinho();
}