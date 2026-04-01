import React, {useState, useEffect} from 'react';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';
import './FormStyles.css';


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
    <div className="page-wrapper">
      <div className="form-container">
        <div className="form-title">
          <i className="fas fa-key"></i>Change Password
        </div>
        <p className="form-subtitle">Secure your account by creating a new password</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">
              <i className="fas fa-lock"></i>Old Password
            </label>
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
          <div className="form-group">
            <label className="form-label">
              <i className="fas fa-lock-open"></i>New Password
            </label>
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
                placeholder="Enter your new password"
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">
              <i className="fas fa-lock"></i>Confirm New Password
            </label>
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
          <button type="submit" className="form-button btn-primary">
            <i className="fas fa-key"></i>Change Password
          </button>
        </form>
      </div>

      <ToastContainer />
    </div>
  );
}

export default ChangePassword;
