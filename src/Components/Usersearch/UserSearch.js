import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './UserSearch.css';

const UserSearch = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://fakestoreapi.com/products');
        const data = await res.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load products');
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // ✅ UPDATED: search across id, title, category, price, rating
  const filteredProducts = products.filter((p) => {
    const term = searchTerm.toLowerCase();
    const combinedFields =
      p.id.toString().toLowerCase() +
      ' ' +
      p.title.toLowerCase() +
      ' ' +
      p.category.toLowerCase() +
      ' ' +
      p.price.toString().toLowerCase() +
      ' ' +
      (p.rating?.rate?.toString().toLowerCase() || '');
    return combinedFields.includes(term);
  });

  if (loading) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center vh-100 text-white">
        <div className="spinner-border text-light mb-3" role="status"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="bg-white bg-opacity-10 backdrop-blur rounded-3 p-3 mb-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <h1 className="text-white mb-3 mb-md-0">Product Search</h1>

        <div className="d-flex gap-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search ID, Name, Category, Price or Rating..."
            style={{ minWidth: '150px', maxWidth: '250px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            className="btn btn-primary"
            onClick={() => navigate('/dashboard')}
          >
            Go to Dashboard
          </button>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center bg-white bg-opacity-95 rounded-3 p-3 mb-3 flex-column flex-md-row">
        <span>{filteredProducts.length} products found</span>
        {searchTerm && <span>Showing results for “{searchTerm}”</span>}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-5 bg-white bg-opacity-95 rounded-3">
          <h3 className="text-secondary">No products found</h3>
          <p className="text-muted">Try searching with another keyword.</p>
        </div>
      ) : (
        <div className="table-responsive bg-white bg-opacity-95 rounded-3 shadow-sm">
          <table className="table table-striped mb-0">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>
                    <img
                      src={product.image}
                      alt={product.title}
                      className="img-fluid rounded"
                      style={{ width: '50px', height: '50px', objectFit: 'contain' }}
                    />
                  </td>
                  <td className="text-truncate" style={{ maxWidth: '200px' }}>
                    {product.title}
                  </td>
                  <td>
                    <span className="badge bg-info text-dark text-capitalize">
                      {product.category}
                    </span>
                  </td>
                  <td className="fw-bold text-success">${product.price}</td>
                  <td className="fw-semibold">{product.rating?.rate || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserSearch;
