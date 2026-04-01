import React, {useState, useEffect} from 'react';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';
import './Dashboard.css';


const Dashboard = () => {
	const navigate = useNavigate();
	const userName = localStorage.getItem('userName');
	const userId = localStorage.getItem('userId');
	const [expenses, setExpenses] = useState([]);
	const [todayTotal, setTodayTotal] = useState([0]);
	const [yesterdayTotal, setYesterdayTotal] = useState([0]);
	const [last7DaysTotal, setLast7DaysTotal] = useState([0]);
	const [last30DaysTotal, setLast30DaysTotal] = useState([0]);
	const [currentYearTotal, setcurrentYearTotal] = useState([0]);
	const [grandTotal, setGrandTotal] = useState([0]);
	
	useEffect(() => {
		if (!userId) {
			navigate('/login');
		}
		fetchExpenses(userId)
	}, []);
	
	const fetchExpenses = async (userId) => {
		try {
			const response = await fetch(
				`http://127.0.0.1:8000/api/manage_expense/${userId}`
			);
			const data = await response.json();
			setExpenses(data);
			calculateTotals(data);
		} catch (error) {
			console.error('Error fetching expenses', error);
		}
	};
	const calculateTotals = (data) => {
		const today = new Date();
		const yesterday = new Date();
		yesterday.setDate(today.getDate(today) - 1);
		const last7Days = new Date();
		last7Days.setDate(today.getDate(today) - 7);
		const last30Days = new Date();
	    last30Days.setDate(today.getDate(today) - 29);
		const currentYear = today.getFullYear();
		const month = today.getMonth();

		let todaySum = 0, yesterdaySum = 0, last7Sum = 0, last30Sum = 0, yearSum = 0, grandSum = 0;
		data.forEach(item => {
			const expenseDate = new Date(item.ExpenseDate);
			expenseDate.setHours(0, 0, 0, 0);
			const amount = parseFloat(item.ExpenseCost) || 0;
			if (expenseDate.toDateString() === today.toDateString()) { todaySum += amount }
			if (expenseDate.toDateString() === yesterday.toDateString()) { yesterdaySum += amount }
			if (expenseDate >= last30Days && expenseDate.getFullYear() === currentYear && expenseDate.getMonth() === month ) { last7Sum += amount }
			if (expenseDate >= last7Days && expenseDate <= today) { last30Sum += amount }
			if (expenseDate.getFullYear() === currentYear) { yearSum += amount }
			grandSum = grandSum + amount;
		});
		setTodayTotal(todaySum);
		setYesterdayTotal(yesterdaySum);
		setLast7DaysTotal(last7Sum);
		setLast30DaysTotal(last30Sum);
		setcurrentYearTotal(yearSum);
		setGrandTotal(grandSum);
	}

	return (
		<div className="dashboard-container">
			{/* Header Section */}
			<div className="dashboard-header">
				<h2>Welcome, {userName} 👋</h2>
				<p>Here's your expense overview</p>
			</div>

			{/* Expense Statistics Cards */}
			<div className="dashboard-grid">
				{/* Today's Expense Card */}
				<div className="stat-card">
					<div className="stat-card-icon">
						<i className="fas fa-calendar-day"></i>
					</div>
					<h3 className="stat-card-title">Today's Expense</h3>
					<p className="stat-card-amount">₹{todayTotal}</p>
				</div>

				{/* Yesterday's Expense Card */}
				<div className="stat-card">
					<div className="stat-card-icon">
						<i className="fas fa-history"></i>
					</div>
					<h3 className="stat-card-title">Yesterday's Expense</h3>
					<p className="stat-card-amount">₹{yesterdayTotal}</p>
				</div>

				{/* Weekly Expense Card */}
				<div className="stat-card">
					<div className="stat-card-icon">
						<i className="fas fa-chart-line"></i>
					</div>
					<h3 className="stat-card-title">Weekly Expense</h3>
					<p className="stat-card-amount">₹{last7DaysTotal}</p>
				</div>

				{/* Monthly Expense Card */}
				<div className="stat-card">
					<div className="stat-card-icon">
						<i className="fas fa-calendar-alt"></i>
					</div>
					<h3 className="stat-card-title">Monthly Expense</h3>
					<p className="stat-card-amount">₹{last30DaysTotal}</p>
				</div>

				{/* Yearly Expense Card */}
				<div className="stat-card">
					<div className="stat-card-icon">
						<i className="fas fa-year"></i>
					</div>
					<h3 className="stat-card-title">Yearly Expense</h3>
					<p className="stat-card-amount">₹{currentYearTotal}</p>
				</div>

				{/* Grand Total Card */}
				<div className="stat-card">
					<div className="stat-card-icon">
						<i className="fas fa-wallet"></i>
					</div>
					<h3 className="stat-card-title">Grand Total</h3>
					<p className="stat-card-amount">₹{grandTotal}</p>
				</div>
			</div>

			{/* Action Cards Section */}
			<div className="action-cards-section">
				<h3 className="action-cards-title">Quick Actions</h3>
				<div className="action-cards-grid">
					{/* Add Expense Card */}
					<button 
						className="action-card"
						onClick={() => navigate('/add_expense')}
						title="Add a new expense"
					>
						<div className="action-card-icon">
							<i className="fas fa-plus-circle"></i>
						</div>
						<h4 className="action-card-title">Add Expense</h4>
						<p className="action-card-subtitle">Create new entry</p>
					</button>

					{/* Manage Expense Card */}
					<button 
						className="action-card"
						onClick={() => navigate('/manage_expense')}
						title="Manage your expenses"
					>
						<div className="action-card-icon">
							<i className="fas fa-tasks"></i>
						</div>
						<h4 className="action-card-title">Manage Expense</h4>
						<p className="action-card-subtitle">Edit & delete</p>
					</button>

					{/* Expense Report Card */}
					<button 
						className="action-card"
						onClick={() => navigate('/expense_report')}
						title="View expense report"
					>
						<div className="action-card-icon">
							<i className="fas fa-receipt"></i>
						</div>
						<h4 className="action-card-title">Expense Report</h4>
						<p className="action-card-subtitle">Detailed analysis</p>
					</button>
				</div>
			</div>

			<ToastContainer />
		</div>
	);
};

export default Dashboard;
