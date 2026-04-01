import React, {useState, useEffect} from 'react';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';
import './FormStyles.css';

const ExpenseReport = () => {
    const navigate = useNavigate();
    const [expenses, setExpenses] = useState([])
    const [grandTotal, setGrandTotal] = useState(0)
    const [fromDate, setFromData] = useState("");
    const [toDate, setToData] = useState('');
    const userId = localStorage.getItem('userId');
        useEffect(() => {
            if (!userId) {
                navigate('/login');
            }
        }, []);
        const handleSubmit = async (e) => {
            e.preventDefault();
            try {
                const response = await fetch(`http://127.0.0.1:8000/api/search_expense/${userId}/?from=${fromDate}&to=${toDate}`);
                const data = await response.json();
                setExpenses(data.expenses);
                setGrandTotal(data.total);

            } catch (error) {
                console.error('Error fething expenses:', error);
                toast.error('Something went wrong. Try again');
            }
        };
  return (
    <div className="page-wrapper">
      <div className="form-container" style={{maxWidth: '100%', padding: '2rem'}}>
        <div className="form-title">
          <i className="fas fa-file-invoice-dollar"></i>Expense Report
        </div>
        <p className="form-subtitle">Search and analyze your expenses between two dates</p>

        <form onSubmit={handleSubmit} style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem'}}>
          <div className="form-group">
            <label className="form-label">
              <i className="fas fa-calendar-alt"></i>From Date
            </label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="fas fa-calendar-alt"></i>
              </span>
              <input
                type="date"
                className="form-control"
                name="fromdate"
                value={fromDate}
                onChange={(e) => setFromData(e.target.value)}
                required
                placeholder="Enter from date"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              <i className="fas fa-calendar-alt"></i>To Date
            </label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="fas fa-calendar-alt"></i>
              </span>
              <input
                type="date"
                className="form-control"
                name="todate"
                value={toDate}
                onChange={(e) => setToData(e.target.value)}
                required
                placeholder="Enter to date"
              />
            </div>
          </div>

          <div className="form-group" style={{display: 'flex', alignItems: 'flex-end'}}>
            <button type="submit" className="form-button btn-primary" style={{width: '100%'}}>
              <i className="fas fa-search"></i>Find Expenses
            </button>
          </div>
        </form>

        {expenses.length > 0 && (
          <div className="table-container">
            <table className="dark-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Item</th>
                  <th>Cost (₹)</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp, index) => (
                  <tr key={exp.id}>
                    <td>{index + 1}</td>
                    <td>{exp.ExpenseDate}</td>
                    <td className="text-left">{exp.ExpenseItem}</td>
                    <td>{exp.ExpenseCost}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="3">Grand Total:</td>
                  <td>₹{grandTotal}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {expenses.length === 0 && (fromDate || toDate) && (
          <div className="empty-state">
            <i className="fas fa-inbox"></i>
            <p>No Expenses Found for the selected date range</p>
          </div>
        )}
      </div>

      <ToastContainer />
    </div>
  );
}

export default ExpenseReport;
