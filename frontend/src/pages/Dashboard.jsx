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
  }, [navigate]);

  // Load expenses
  useEffect(() => {
    const loadExpenses = async () => {
      try {
        const { data } = await api.get('/expenses');
        setItems(data);
      } catch (err) {
        alert('Failed to load expenses: ' + (err.response?.data?.error || err.message));
      }
    };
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
      setItems(prev => [...prev, data]);
      setProduct('');
      setPrice('');
      setDate('');
    } catch (err) {
      alert('Failed to add expense: ' + (err.response?.data?.error || err.message));
    }
  };

  // Delete expense
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;
    try {
      await api.delete(`/expenses/${id}`);
      setItems(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      alert('Failed to delete expense: ' + (err.response?.data?.error || err.message));
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    setAuthToken(null);
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <h1>Expense Tracker Dashboard</h1>
      <button className="logout-btn" onClick={handleLogout}>Logout</button>

      <section className="add-expense">
        <h2>Add Expense</h2>
        <form onSubmit={handleAddExpense}>
          <input
            type="text"
            placeholder="Product Name"
            value={product}
            onChange={e => setProduct(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={e => setPrice(e.target.value)}
            required
          />
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            required
          />
          <button type="submit">Add</button>
        </form>
      </section>

      <section className="expenses-list">
        <h2>Expenses</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Price</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((e) => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.product_name}</td>
                <td>{Number(e.price).toFixed(2)}</td>
                <td>{new Date(e.expense_date).toLocaleDateString()}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(e.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
