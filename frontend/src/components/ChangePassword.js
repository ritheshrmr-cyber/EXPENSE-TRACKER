import React, {useState, useEffect} from 'react';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';


const ChangePassword = () => {
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');
        useEffect(() => {
            if (!userId) {
                navigate('/login');
            }
        }, []);

        const [formData, setFormData] = useState({
            oldPassword: '',
            newPassword: '',
            confirmPassword: '',
        });
        const handleChange = (e) => {
            setFormData({...formData, [e.target.name]: e.target.value});
        };
        const handleSubmit = async (e) => {
            e.preventDefault();
            if (formData.newPassword !== formData.confirmPassword) {
                toast.error("New password does not match");
                return;
            }
            try {
                const response = await fetch(`http://127.0.0.1:8000/api/change_password/${userId}/`, {
                    method: 'POST',
                    header: {'Content-Type': 'application/json'},
                    body: JSON.stringify({
                        oldPassword: formData.oldPassword,
                        newPassword: formData.newPassword,
                    })
                });
                if (response.status === 200) {
                    toast.success('Password is set successfully');
                    setFormData({oldPassword:'',newPassword:'',confirmPassword:''})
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
   <div className="container mt-5">
            <div className="text-center mb-4">
                <h1>
                    <i className="fas fa-key me-2"></i> Change Password
                </h1>
                <p className="text-primary">
                    Secure your account by creating a new password
                </p>
            </div>
            <form
                className="p-4 border rounded shadow mx-auto"
                style={{maxWidth: '400px'}}
                onSubmit={handleSubmit}
            >
                <div className="mb-3">
                    <label className="form-label">Old Password</label>
                    <div className="input-group">
                        <span className="input-group-text">
                            <i className="fas fa-lock"></i>
                        </span>
                        <input
                            type="password"
                            className="form-control"
                            name="oldPassword"
                            value={formData.oldPassword}
                            onChange={handleChange}
                            required
                            placeholder="Enter your old password"
                        />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">New Password</label>
                    <div className="input-group">
                        <span className="input-group-text">
                            <i className="fas fa-lock-open"></i>
                        </span>
                        <input
                            type="password"
                            className="form-control"
                            name="newPassword"
                            value={formData.newPassword}
                            onChange={handleChange}
                            required
                            placeholder="Enter your New Password"
                        />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">Confirm New Passowrd</label>
                    <div className="input-group">
                        <span className="input-group-text">
                            <i className="fas fa-lock"></i>
                        </span>
                        <input
                            type="password"
                            className="form-control"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            placeholder="Confirm your password"
                        />
                    </div>
                </div>
                <button type="submit" className="btn btn-primary w-100 mt-3">
                    <i className="fas fa-key me-2"></i>Change
                </button>
            </form>
   
            <ToastContainer />
        </div>
  )
}

export default ChangePassword;
