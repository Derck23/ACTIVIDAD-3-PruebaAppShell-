import { useState, useEffect } from 'react'

function ProductsView() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    // Simular carga de datos
    const mockProducts = [
      { id: 1, name: 'Laptop Gaming', price: '$1200', category: 'Tecnología', rating: 4.5 },
      { id: 2, name: 'Smartphone Pro', price: '$800', category: 'Tecnología', rating: 4.2 },
      { id: 3, name: 'Auriculares Inalámbricos', price: '$150', category: 'Audio', rating: 4.7 },
      { id: 4, name: 'Tablet HD', price: '$450', category: 'Tecnología', rating: 4.0 },
      { id: 5, name: 'Smart Watch', price: '$299', category: 'Wearables', rating: 4.3 },
      { id: 6, name: 'Cámara Digital', price: '$650', category: 'Fotografía', rating: 4.6 }
    ]
    
    // Simular delay de red
    setTimeout(() => {
      setProducts(mockProducts)
    }, 500)
  }, [])

  return (
    <div className="view active">
      <h2>Nuestros Productos</h2>
      <div className="content-grid">
        {products.length === 0 ? (
          <p>Cargando productos...</p>
        ) : (
          products.map(product => (
            <div key={product.id} className="card">
              <div className="card-header">
                <h3>{product.name}</h3>
                <span className="badge">{product.category}</span>
              </div>
              <div className="card-body">
                <p className="price">{product.price}</p>
                <div className="rating">
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
                  <span>({product.rating})</span>
                </div>
              </div>
              <div className="card-footer">
                <button className="btn-primary">Agregar al Carrito</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ProductsView