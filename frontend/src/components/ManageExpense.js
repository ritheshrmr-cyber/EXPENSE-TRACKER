import React, {useState, useEffect} from 'react';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';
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
		<div className="container mt-5">
			<div className="text-center mb-4">
				<h1>
					<i className="fas fa-tasks me-2"></i>Manage Expense
				</h1>
				<p className="text-muted">View, Edit ,or delete your expense</p>
			</div>
			<div>
				<table className="table table-striped table-bordered">
					<thead className="table-dark text-center">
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
									<td>{exp.ExpenseItem}</td>
									<td>{exp.ExpenseCost}</td>
									<td>
										<button className="btn btn-sm btn-info me-2 " onClick={() => handleEdit(exp)}>
											<i className="fas fa-edit "></i>Edit
										</button>
										<button className="btn btn-sm btn-danger" onClick={()=>handleDelete(exp.id)}>
											<i className="fas fa-trash-alt"></i>Delete
										</button>
									</td>
								</tr>
							))
						) : (
							<tr>
								<td colspan="5" className="text-center text-muted">
									<i className="fas fa-exclamation-circle me-2"></i>No Expense
									Found
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
			{ editExpense && (
				< div className="modal show d-block" style={{background: 'rgba(0,0,0,0.5)'}}>
			<div className="modal-dialog" >
				<div className="modal-content">
					<div className="modal-header bg-primary text-white">
						<h5 className="modal-title"><i className='fas fa-pen me-2'></i>Edit Expense</h5>
						<button
							type="button"
							className="btn-close"
							onClick={()=>setEditExpense(null)}		
						></button>
					</div>
					<div className="modal-body">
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
									value={editExpense.ExpenseDate}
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
									value={editExpense.ExpenseItem}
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
							Save changes
						</button>
                            
						<button
							type="button"
							className="btn btn-secondary"
									data-bs-dismiss="modal"
									onClick={()=>setEditExpense(null)}
						>
							Close
						</button>
					</div>
				</div>
			</div>
		</div>
)}
			<ToastContainer />
		</div>
	)
}

export default ManageExpense;
