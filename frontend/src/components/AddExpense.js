import React, {useState, useEffect} from 'react';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';
import './FormStyles.css';


function AddExpense() {
	const navigate = useNavigate();
	const today = new Date();
	const [formData, setFormData] = useState({
		ExpenseDate: '',
		ExpenseItem: '',
		ExpenseCost: '',
	});
	
	const userId = localStorage.getItem('userId');
	useEffect(() => {
		if (!userId) {
			navigate('/login');
		}
	}, []);
	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
		
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		
		const selectedDateStr = formData.ExpenseDate;
		const todayStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
		
		if (selectedDateStr > todayStr) {
			toast.error('The given date cannot be in the future');
			return;
		}

		try {
			const response = await fetch('http://127.0.0.1:8000/api/add_expense', {
				method: 'POST',
				header: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					...formData,
					UserId: userId,
					Today:today
				}),
			});

			const data = await response.json();
			   
				if (response.status === 201) {
					toast.success(data.message);
					setTimeout(() => {
						navigate('/dashboard');
					}, 2000);
				} else {
					toast.error(data.message);
				}
			} catch (error) {
				console.error('Error:', error);
				toast.error('Something went wrong. Try again');
			}
	};
	return (
		<div className="page-wrapper">
			<div className="form-container">
				<div className="form-title">
					<i className="fas fa-plus-circle"></i>Add Expense
				</div>
				<p className="form-subtitle">Add all your expenses and keep track of your spending</p>
				<form onSubmit={handleSubmit}>
					<div className="form-group">
						<label className="form-label">
							<i className="fas fa-calendar"></i>Expense Date
						</label>
						<div className="input-group">
							<span className="input-group-text">
								<i className="fas fa-calendar"></i>
							</span>
							<input
								type="date"
								className="form-control"
								name="ExpenseDate"
								value={formData.ExpenseDate}
								onChange={handleChange}
								required
								placeholder="Enter your date"
							/>
						</div>
					</div>
					<div className="form-group">
						<label className="form-label">
							<i className="fas fa-list"></i>Expense Item
						</label>
						<div className="input-group">
							<span className="input-group-text">
								<i className="fas fa-list"></i>
							</span>
							<input
								type="text"
								className="form-control"
								name="ExpenseItem"
								value={formData.ExpenseItem}
								onChange={handleChange}
								required
								placeholder="Enter your Item"
							/>
						</div>
					</div>
					<div className="form-group">
						<label className="form-label">
							<i className="fas fa-rupee-sign"></i>Expense Cost
						</label>
						<div className="input-group">
							<span className="input-group-text">
								<i className="fas fa-rupee-sign"></i>
							</span>
							<input
								type="number"
								className="form-control"
								name="ExpenseCost"
								value={formData.ExpenseCost}
								onChange={handleChange}
								required
								placeholder="Enter your cost"
							/>
						</div>
					</div>

					<button type="submit" className="form-button btn-primary">
						<i className="fas fa-plus"></i>Add Expense
					</button>
				</form>
			</div>

			<ToastContainer />
		</div>
	);
}

export default AddExpense;
