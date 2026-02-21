let totalGeral = 0;
let listaCarrinho = document.getElementById('lista-produtos');
let valorCarrinho = document.getElementById('valor-total');


function adicionar(){
 let produto = document.getElementById('produto').value;
 let Nomeproduto = produto.split ('-')[0];
 let valorProduto = produto.split('R$')[1];
 let quantidadeProduto = document.getElementById('quantidade').value;
  let quantidadeProdutoObrigatoria = 1;

 let preço = quantidadeProduto * valorProduto ; 
 
 
 
   if (quantidadeProdutoObrigatoria > quantidadeProduto){
    alert('Você nao selecionou a quantidade de Produtos!')

   }else{
 listaCarrinho.innerHTML = listaCarrinho.innerHTML + `<section class="carrinho__produtos" id="lista-produtos">
        <section class="carrinho__produtos__produto">
          <span class="texto-azul">x${quantidadeProduto}</span> ${Nomeproduto} <span class="texto-azul">R$${preço}</span>
        </section>  `;

   }

    document.getElementById('quantidade').value = '';

 totalGeral= totalGeral+ preço
  
 
 valorCarrinho.innerHTML= `R$ ${totalGeral}`



    


 
 
}

function limpar(){ 
  document.getElementById('lista-produtos').innerHTML= ('')
 document.getElementById('valor-total').textContent = 'R$0'




}