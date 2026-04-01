import React, {useState} from 'react';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';
import './FormStyles.css';


const Signup = () => {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		FullName: '',
		Email: '',
		Password: '',
	});
	const handleChange = (e) => {
		setFormData({...formData, [e.target.name]: e.target.value});
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			const response = await fetch('http://127.0.0.1:8000/api/signup', {
				method: 'POST',
				header: {'Content-Type': 'application/json'},
				body: JSON.stringify(formData),
			});
			if (response.status === 201) {
				toast.success('Signup successfull Please Login');
				setTimeout(() => {
					navigate('/login');
				}, 2000);
			} else {
				const data = await response.json();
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
					<i className="fas fa-user-plus"></i>Sign Up
				</div>
				<p className="form-subtitle">Create your account to start tracking expenses</p>
				<form onSubmit={handleSubmit}>
					<div className="form-group">
						<label className="form-label">
							<i className="fas fa-user"></i>Full Name
						</label>
						<div className="input-group">
							<span className="input-group-text">
								<i className="fas fa-user"></i>
							</span>
							<input
								type="text"
								className="form-control"
								name="FullName"
								value={formData.FullName}
								onChange={handleChange}
								required
								placeholder="Enter your name"
							/>
						</div>
					</div>
					<div className="form-group">
						<label className="form-label">
							<i className="fas fa-envelope"></i>Email
						</label>
						<div className="input-group">
							<span className="input-group-text">
								<i className="fas fa-envelope"></i>
							</span>
							<input
								type="email"
								className="form-control"
								name="Email"
								value={formData.Email}
								onChange={handleChange}
								required
								placeholder="Enter your email"
							/>
						</div>
					</div>
					<div className="form-group">
						<label className="form-label">
							<i className="fas fa-lock"></i>Password
						</label>
						<div className="input-group">
							<span className="input-group-text">
								<i className="fas fa-lock"></i>
							</span>
							<input
								type="password"
								className="form-control"
								name="Password"
								value={formData.Password}
								onChange={handleChange}
								required
								placeholder="Enter your password"
							/>
						</div>
					</div>
					<button type="submit" className="form-button btn-primary">
						<i className="fas fa-user-plus"></i>Sign Up
					</button>
				</form>
			</div>

			<ToastContainer />
		</div>
	);
};

export default Signup;
