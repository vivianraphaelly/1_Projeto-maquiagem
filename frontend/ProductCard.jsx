export const ProductCard = ({ nome, categoria, preco, imagem, isNovo }) => {
  return (
    <div className="card-produto">
      {isNovo && <div className="badge" style={{position: 'absolute', background: '#ffb7c5', color: 'white', padding: '5px 10px', borderRadius: '15px', margin: '10px'}}>Novo</div>}
      <img src={imagem} alt={nome} />
      <div className="info-produto">
        <span className="categoria">{categoria}</span>
        <h3>{nome}</h3>
        <p className="preco">R$ {preco}</p>
        <button className="btn-comprar">Adicionar ao Carrinho</button>
      </div>
    </div>
  );
};