import React from 'react';
import {Link} from 'react-router-dom';
import './FormStyles.css';


function Home() {
	const userId = localStorage.getItem('userId');
	return (
		<div className="page-wrapper">
			<div className="form-container" style={{maxWidth: '600px', textAlign: 'center'}}>
				<div className="form-title">
					<i className="fas fa-wallet"></i>Daily Expense Tracker
				</div>
				<p className="form-subtitle">Track your daily expenses easily and efficiently</p>
				<div style={{marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem'}}>
					{userId ? (
						<Link to="/dashboard" className="form-button btn-primary">
							<i className="fas fa-tachometer-alt"></i>Go to Dashboard
						</Link>
					) : (
						<>
							<Link to="/signup" className="form-button btn-primary">
								<i className="fas fa-user-plus"></i>Sign Up
							</Link>
							<Link to="/login" className="form-button btn-info">
								<i className="fas fa-sign-in-alt"></i>Login
							</Link>
						</>
					)}
				</div>
			</div>
		</div>
	);
}

export default Home;
