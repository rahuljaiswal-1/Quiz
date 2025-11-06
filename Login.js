import React, { useState } from 'react';

const Login = ({ onLogin, onSwitchToSignup, onSwitchToForgotPassword }) => {
     const [formData, setFormData] = useState({
          email: '',
          password: ''
     });
     const [loading, setLoading] = useState(false);
     const [error, setError] = useState('');

     const handleChange = (e) => {
          setFormData({
               ...formData,
               [e.target.name]: e.target.value
          });
     };

     const handleSubmit = async (e) => {
          e.preventDefault();
          setLoading(true);
          setError('');

          try {
               const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: {
                         'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData),
               });

               const data = await response.json();

               if (response.ok) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('user', JSON.stringify(data.user));
                    onLogin(data.user);
               } else {
                    setError(data.message || 'Login failed');
               }
          } catch (err) {
               setError('Network error. Please try again.');
          } finally {
               setLoading(false);
          }
     };

     return (
          <div className="container mt-5">
               <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-4">
                         <div className="card shadow">
                              <div className="card-body p-4">
                                   <h3 className="card-title text-center mb-4">Login</h3>

                                   {error && (
                                        <div className="alert alert-danger" role="alert">
                                             {error}
                                        </div>
                                   )}

                                   <form onSubmit={handleSubmit}>
                                        <div className="mb-3">
                                             <label htmlFor="email" className="form-label">Email</label>
                                             <input
                                                  type="email"
                                                  className="form-control"
                                                  id="email"
                                                  name="email"
                                                  value={formData.email}
                                                  onChange={handleChange}
                                                  required
                                             />
                                        </div>

                                        <div className="mb-3">
                                             <label htmlFor="password" className="form-label">Password</label>
                                             <input
                                                  type="password"
                                                  className="form-control"
                                                  id="password"
                                                  name="password"
                                                  value={formData.password}
                                                  onChange={handleChange}
                                                  required
                                             />
                                        </div>

                                        <button
                                             type="submit"
                                             className="btn btn-primary w-100 mb-3"
                                             disabled={loading}
                                        >
                                             {loading ? 'Logging in...' : 'Login'}
                                        </button>
                                   </form>

                                   <div className="text-center">
                                        <button
                                             className="btn btn-link p-0 mb-2"
                                             onClick={onSwitchToForgotPassword}
                                        >
                                             Forgot Password?
                                        </button>
                                        <br />
                                        <span className="text-muted">Don't have an account? </span>
                                        <button
                                             className="btn btn-link p-0"
                                             onClick={onSwitchToSignup}
                                        >
                                             Sign Up
                                        </button>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default Login;