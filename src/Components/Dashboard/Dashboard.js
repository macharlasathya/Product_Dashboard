import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // for navigation
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import './Dashboard.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  const totalProducts = products.length;
  const categories = [...new Set(products.map((p) => p.category))];
  const totalCategories = categories.length;

  const avgPrice =
    products.reduce((sum, p) => sum + p.price, 0) / totalProducts;
  const avgRating =
    products.reduce((sum, p) => sum + (p.rating?.rate || 0), 0) /
    totalProducts;

  const productsPerCategory = categories.map((cat) => ({
    category: cat,
    count: products.filter((p) => p.category === cat).length,
  }));

  return (
    <div>
      {/* === HEADER SECTION === */}
      <div className="dashboard-header">
        <div className="container d-flex justify-content-between align-items-center">
          <h2 className="mb-0">Product Analytics Dashboard</h2>
          <div>
            <Link to="/" className="nav-link-custom">
              Dashboard
            </Link>
            <Link to="/user-search" className="nav-link-custom">
              User Search Product
            </Link>
          </div>
        </div>
      </div>

      <div className="container mt-4">
        {/* KPI Cards */}
        <div className="row mt-4">
          <div className="col-md-3">
            <div className="kpi-card">
              <h5>Total Products</h5>
              <p>{totalProducts}</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="kpi-card">
              <h5>Total Categories</h5>
              <p>{totalCategories}</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="kpi-card">
              <h5>Average Price</h5>
              <p>${avgPrice.toFixed(2)}</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="kpi-card">
              <h5>Average Rating</h5>
              <p>{avgRating.toFixed(1)}</p>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="chart-container mt-5">
          <h4 className="text-center">Products per Category</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={productsPerCategory}
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#007bff" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
