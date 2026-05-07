import './style_produtos.css';
import { ProductCard } from './ProductCard';

export function Produtos() {
  const listaProdutos = [
    { id: 1, nome: "Batom Velvet Rose", categoria: "Lábios", preco: "45,90", imagem: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300", isNovo: true },
    { id: 2, nome: "Paleta Nude Soft", categoria: "Olhos", preco: "89,00", imagem: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300", isNovo: false },
    { id: 3, nome: "Blush Peach Glow", categoria: "Rosto", preco: "32,50", imagem: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=300", isNovo: false }
  ];

  return (
    <div className="container-main">
      <header className="header-produtos">
        <h1>Minha Coleção 💖</h1>
        <p>Produtos selecionados para o seu brilho natural</p>
      </header>

      <main className="container-produtos">
        {listaProdutos.map(prod => (
          <ProductCard key={prod.id} {...prod} />
        ))}
      </main>
    </div>
  );
}