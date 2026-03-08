import React from 'react';
import {Link} from 'react-router-dom';

function Home() {
	const userId = localStorage.getItem('userId');
	return (
		<div className="container text-center mt-5">
			<h1>
				Welcome to <span className="text-primary">Daily expense tracker</span>
			</h1>
			<p className="lead">Track your daily expenses easily and efficently</p>
			<div className="mt-4">
				{userId ? (
					<>
						<Link to="/dashboard" className="btn btn-warning mx-2">
							<i className="fas fa-tachometer-alt me-2"></i>Go to Dashboard
						</Link>
					</>
				) : (
					<>
						<Link to="/signup" className="btn btn-primary me-2">
							<i className="fas fa-user-plus me-2"></i>Sign up
						</Link>
						<Link to="/login" className="btn btn-success ">
							<i className="fas fa-sign-in-alt me-2"></i>Login
						</Link>
					</>
				)}
			</div>
		</div>
	);
}

export default Home;
