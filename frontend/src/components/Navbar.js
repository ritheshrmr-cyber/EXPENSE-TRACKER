import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
	const navigate = useNavigate();
	const userId = localStorage.getItem('userId');
	const [isExpanded, setIsExpanded] = useState(false);

	const handleLogout = () => {
		localStorage.removeItem('userId');
		navigate('/login');
	};

	const handleSidebarEnter = () => {
		setIsExpanded(true);
	};

	const handleSidebarLeave = () => {
		setIsExpanded(false);
	};

	return (
		<aside
			className={`vertical-sidebar ${isExpanded ? 'expanded' : 'collapsed'}`}
			onMouseEnter={handleSidebarEnter}
			onMouseLeave={handleSidebarLeave}
		>
{/* Sidebar Header/Logo - Clickable */}
		<Link to="/" className="sidebar-logo" title="Go to Home">
			<i className="fas fa-wallet"></i>
			<span className="logo-text">Expense Tracker</span>
		</Link>

			{/* Navigation Menu */}
			<nav className="sidebar-menu">
				<ul className="menu-list">
					{userId ? (
						<>
							{/* Divider */}
							<li className="menu-divider"></li>

							{/* Dashboard Link */}
							<li className="menu-item">
								<Link to="/dashboard" className="menu-link" title="Dashboard">
									<i className="fas fa-tachometer-alt"></i>
									<span className="menu-text">Dashboard</span>
								</Link>
							</li>

							{/* Add Expense Link */}
							<li className="menu-item">
								<Link to="/add_expense" className="menu-link" title="Add Expense">
									<i className="fas fa-plus-circle"></i>
									<span className="menu-text">Add Expense</span>
								</Link>
							</li>

							{/* Manage Expense Link */}
							<li className="menu-item">
								<Link to="/manage_expense" className="menu-link" title="Manage Expenses">
									<i className="fas fa-tasks"></i>
									<span className="menu-text">Manage Expense</span>
								</Link>
							</li>

							{/* Expense Report Link */}
							<li className="menu-item">
								<Link to="/expense_report" className="menu-link" title="Expense Report">
									<i className="fas fa-receipt"></i>
									<span className="menu-text">Expense Report</span>
								</Link>
							</li>

							{/* Change Password Link */}
							<li className="menu-item">
								<Link to="/change_password" className="menu-link" title="Change Password">
									<i className="fas fa-lock"></i>
									<span className="menu-text">Change Password</span>
								</Link>
							</li>

							{/* Divider */}
							<li className="menu-divider"></li>

							{/* Logout Button */}
							<li className="menu-item">
								<button
									className="menu-link logout-link"
									onClick={handleLogout}
									title="Logout"
								>
									<i className="fas fa-sign-out-alt"></i>
									<span className="menu-text">Logout</span>
								</button>
							</li>
						</>
					) : (
						<>
							{/* Divider */}
							<li className="menu-divider"></li>

							{/* Signup Link */}
							<li className="menu-item">
								<Link to="/signup" className="menu-link" title="Sign Up">
									<i className="fas fa-user-plus"></i>
									<span className="menu-text">Signup</span>
								</Link>
							</li>

							{/* Login Link */}
							<li className="menu-item">
								<Link to="/login" className="menu-link" title="Login">
									<i className="fas fa-sign-in-alt"></i>
									<span className="menu-text">Login</span>
								</Link>
							</li>
						</>
					)}
				</ul>
			</nav>
		</aside>
	);
};

export default Navbar;
