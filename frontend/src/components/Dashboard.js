import React, {useState, useEffect} from 'react';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';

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
		<div className="container mt-4">
			<div className="text-center">
				<h2>Welcome, {userName} !</h2>
				<p className="text-muted ">Here's your expense overview</p>
			</div>
			<div className='row g-4'>
				<div className='col-md-4'>
				<div className='card bg-primary text-white text-center mb-3' style={{height:'150px'}}>
						<div className='card-body'>
						<h5 className='card-title '><i className='fas fa-calendar-day me-2'></i>Today's Expense</h5>	
							<p className='card-text fs-4'>₹ {todayTotal}</p>	
					</div>
					</div>
					
				</div>
				<div className='col-md-4'>
				<div className='card bg-success text-white text-center' style={{height:'150px'}}>
						<div className='card-body'>
						<h5 className='card-title '><i className='fas fa-calendar-day me-2'></i>Yesterday's Expense</h5>	
							<p className='card-text fs-4'>₹{yesterdayTotal}</p>	
					</div>
					</div>
					
				</div>
				<div className='col-md-4'>
				<div className='card bg-warning text-white text-center' style={{height:'150px'}}>
						<div className='card-body'>
						<h5 className='card-title '><i className='fas fa-calendar-day me-2'></i>Weekly Expense</h5>	
							<p className='card-text fs-4'>₹{last30DaysTotal}</p>	
					</div>
					</div>
					
				</div>
				<div className='col-md-4'>
				<div className='card bg-danger text-white text-center ' style={{height:'150px'}}>
						<div className='card-body'>
						<h5 className='card-title '><i className='fas fa-calendar-day me-2'></i>Monthly Expense</h5>	
							<p className='card-text fs-4'>₹{last7DaysTotal}</p>	
					</div>
					</div>
					
				</div>
				<div className='col-md-4'>
				<div className='card bg-secondary text-white text-center ' style={{height:'150px'}}>
						<div className='card-body'>
						<h5 className='card-title '><i className='fas fa-calendar-day me-2'></i>Yearly Expense</h5>	
							<p className='card-text fs-4'>₹{currentYearTotal}</p>	
					</div>
					</div>
					
				</div>
				<div className='col-md-4'>
				<div className='card bg-info text-white text-center ' style={{height:'150px'}}>
						<div className='card-body'>
						<h5 className='card-title '><i className='fas fa-calendar-day me-2'></i>Grand Total</h5>	
							<p className='card-text fs-4'>₹{grandTotal}</p>	
					</div>
					</div>
					
				</div>
				

			</div>
		</div>
	);
};

export default Dashboard;
