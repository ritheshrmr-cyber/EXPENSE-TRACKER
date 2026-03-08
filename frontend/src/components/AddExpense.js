import React, {useState, useEffect} from 'react';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';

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
		<div className="container mt-5">
			<div className="text-center mb-4">
				<h1>
					<i className="fas fa-plus-circle"></i>Add Expense
				</h1>
				<p className="text-primary">Add all your expenses</p>
			</div>
			<form
				className="p-4 border rounded shadow mx-auto"
				style={{maxWidth: '400px'}}
				onSubmit={handleSubmit}
			>
				<div className="mb-3">
					<label className="form-label">Expense Date</label>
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
				<div className="mb-3">
					<label className="form-label"> Expense Item</label>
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
				<div className="mb-3">
					<label className="form-label">Expense Cost</label>
					<div className="input-group">
						<span className="input-group-text">
							<i className=" fas fa-rupee-sign"></i>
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

				<button type="submit" className="btn btn-primary w-100 mt-3">
					<i className="fas fa-plus me-2"></i>Add{' '}
				</button>
			</form>

			<ToastContainer />
		</div>
	);
}

export default AddExpense;
