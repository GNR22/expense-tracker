import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { setAuthToken } from '../api';
import '../css/Dashboard.css';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [product, setProduct] = useState('');
  const [price, setPrice] = useState('');
  const [date, setDate] = useState('');
  const navigate = useNavigate();

  // Set token from localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/');
      return;
    }
    setAuthToken(token);
  }, []);

  // Load expenses
  useEffect(() => {
    async function loadExpenses() {
      try {
        const { data } = await api.get('/expenses');
        setItems(data);
      } catch (err) {
        alert('Failed to load expenses: ' + (err.response?.data?.error || err.message));
      }
    }
    loadExpenses();
  }, []);

  // Add new expense
  const handleAddExpense = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/expenses', {
        product_name: product,
        price: parseFloat(price),
        expense_date: date,
      });
      setItems(prev => [...prev, data]); // Add new expense to state
      setProduct('');
      setPrice('');
      setDate('');
    } catch (err) {
      alert('Failed to add expense: ' + (err.response?.data?.error || err.message));
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    setAuthToken(null);
    navigate('/');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Expense Tracker Dashboard</h1>
      <button onClick={handleLogout} style={{ marginBottom: '20px' }}>Logout</button>

      <h2>Add Expense</h2>
      <form onSubmit={handleAddExpense} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Product Name"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          required
          style={{ marginRight: '10px' }}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={{ marginRight: '10px' }}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          style={{ marginRight: '10px' }}
        />
        <button type="submit">Add</button>
      </form>

      <h2>Expenses</h2>
      <table border="1" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Price</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {items.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.product_name}</td>
              <td>{e.price}</td>
              <td>{new Date(e.expense_date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
