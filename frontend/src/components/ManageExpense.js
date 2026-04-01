import React, {useState, useEffect} from 'react';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';
import './FormStyles.css';

const ManageExpense = () => {
	const navigate = useNavigate();
	const [expenses, setExpenses] = useState([])
	const userId = localStorage.getItem('userId');
	useEffect(() => {
		if (!userId) {
			navigate('/login');
		}
		fetchExpenses(userId);
	}, []);
	const [editExpense, setEditExpense] = useState(null);

	const handleEdit = (expense) => {
		setEditExpense(expense);
	}
	const handleChange = (e) => {
		setEditExpense({ ...editExpense, [e.target.name]: e.target.value });
	};
	const fetchExpenses = async (userId) => {
		try {
			const response = await fetch(
				`http://127.0.0.1:8000/api/manage_expense/${userId}`
			);
			const data = await response.json();
			setExpenses(data);
		} catch (error) {
			console.error('Error fetching expenses', error);
		}
	};
	const handleUpdate = async () => {
		try {
			const response = await fetch(
				`http://127.0.0.1:8000/api/update_expense/${editExpense.id}/`, {
				method: 'PUT',
				header: {'Content-Type': 'application/json'},
				body: JSON.stringify(editExpense)
			});
			if (response.status === 200) {
				toast.success('Expense updated successfully')
				setEditExpense(null);
				fetchExpenses(userId);
			}
			else {
				toast.error('Faild to update expense');
			}
		} catch (error) {
			console.error('Error fetching expenses', error);
			toast.error('Something went wrong');
		}
	};
	const handleDelete = async (expenseId) => {
		if (window.confirm('Are you sure you want to delete this expense')) {
			try {
				const response = await fetch(
					`http://127.0.0.1:8000/api/delete_expense/${expenseId}/`, {
					method: 'DELETE',
				});
				if (response.status === 200) {
					toast.success('Expense deleted successfully')
					fetchExpenses(userId);
				}
				else {
					toast.error('Faild to delete expense');
				}
			} catch (error) {
				console.error('Error deleting expenses', error);
				toast.error('Something went wrong');
			}
		}
	};
	return (
		<div className="page-wrapper">
			<div className="form-container" style={{maxWidth: '100%', padding: '2rem'}}>
				<div className="form-title">
					<i className="fas fa-tasks"></i>Manage Expenses
				</div>
				<p className="form-subtitle">View, Edit, or Delete your expenses</p>

				<div className="table-container">
					<table className="dark-table">
						<thead>
							<tr>
								<th>#</th>
								<th>Date</th>
								<th>Item</th>
								<th>Cost (₹)</th>
								<th>Action</th>
							</tr>
						</thead>
						<tbody>
							{expenses.length > 0 ? (
								expenses.map((exp, index) => (
									<tr key={exp.id}>
										<td>{index + 1}</td>
										<td>{exp.ExpenseDate}</td>
										<td className="text-left">{exp.ExpenseItem}</td>
										<td>{exp.ExpenseCost}</td>
										<td>
											<div className="button-group" style={{gap: '0.5rem', marginTop: 0}}>
												<button className="btn btn-info" onClick={() => handleEdit(exp)}>
													<i className="fas fa-edit"></i>Edit
												</button>
												<button className="btn btn-danger" onClick={() => handleDelete(exp.id)}>
													<i className="fas fa-trash-alt"></i>Delete
												</button>
											</div>
										</td>
									</tr>
								))
							) : (
								<tr>
									<td colSpan="5" className="empty-state">
										<i className="fas fa-inbox"></i>
										<p>No Expenses Found</p>
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			</div>

			{editExpense && (
				<div className="modal show">
					<div className="modal-dialog">
						<div className="modal-content">
							<div className="modal-header">
								<h5 className="modal-title">
									<i className="fas fa-pen"></i>Edit Expense
								</h5>
								<button
									type="button"
									className="btn-close"
									onClick={() => setEditExpense(null)}
								></button>
							</div>
							<div className="modal-body">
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
											value={editExpense.ExpenseDate}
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
											value={editExpense.ExpenseItem}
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
											value={editExpense.ExpenseCost}
											onChange={handleChange}
											required
											placeholder="Enter your cost"
										/>
									</div>
								</div>
							</div>

							<div className="modal-footer">
								<button type="button" className="btn btn-primary" onClick={handleUpdate}>
									<i className="fas fa-save"></i>Save changes
								</button>
								<button
									type="button"
									className="btn btn-secondary"
									onClick={() => setEditExpense(null)}
								>
									<i className="fas fa-times"></i>Close
								</button>
							</div>
						</div>
					</div>
				</div>
			)}

			<ToastContainer />
		</div>
	);
}

export default ManageExpense;
