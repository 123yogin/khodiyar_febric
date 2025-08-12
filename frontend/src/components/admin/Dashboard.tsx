
import React from 'react';
import { orders } from '../../data/orders';
import { users } from '../../data/users';
import { useProducts } from '../../context/ProductContext';

const Dashboard: React.FC = () => {
  const { products } = useProducts();
  const totalProducts = products.length;
  const totalOrders = orders.length;
  const totalUsers = users.length;
  const totalSales = orders.reduce((acc, order) => acc + order.total, 0);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-blue-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-blue-800">Total Products</h3>
          <p className="text-3xl font-bold text-blue-900">{totalProducts}</p>
        </div>
        <div className="bg-green-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-green-800">Total Orders</h3>
          <p className="text-3xl font-bold text-green-900">{totalOrders}</p>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-yellow-800">Total Users</h3>
          <p className="text-3xl font-bold text-yellow-900">{totalUsers}</p>
        </div>
        <div className="bg-indigo-100 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-indigo-800">Total Sales</h3>
          <p className="text-3xl font-bold text-indigo-900">${totalSales.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
