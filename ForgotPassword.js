import React, { useState } from 'react';

const ForgotPassword = ({ onSwitchToLogin }) => {
     const [email, setEmail] = useState('');
     const [loading, setLoading] = useState(false);
     const [message, setMessage] = useState('');
     const [error, setError] = useState('');

     const handleSubmit = async (e) => {
          e.preventDefault();
          setLoading(true);
          setError('');
          setMessage('');

          try {
               const response = await fetch('/api/auth/forgot-password', {
                    method: 'POST',
                    headers: {
                         'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email }),
               });

               const data = await response.json();

               if (response.ok) {
                    setMessage('Password reset link sent to your email!');
               } else {
                    setError(data.message || 'Failed to send reset email');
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
                                   <h3 className="card-title text-center mb-4">Forgot Password</h3>

                                   {error && (
                                        <div className="alert alert-danger" role="alert">
                                             {error}
                                        </div>
                                   )}

                                   {message && (
                                        <div className="alert alert-success" role="alert">
                                             {message}
                                        </div>
                                   )}

                                   <form onSubmit={handleSubmit}>
                                        <div className="mb-3">
                                             <label htmlFor="email" className="form-label">Email Address</label>
                                             <input
                                                  type="email"
                                                  className="form-control"
                                                  id="email"
                                                  value={email}
                                                  onChange={(e) => setEmail(e.target.value)}
                                                  placeholder="Enter your email address"
                                                  required
                                             />
                                             <div className="form-text">
                                                  We'll send you a link to reset your password.
                                             </div>
                                        </div>

                                        <button
                                             type="submit"
                                             className="btn btn-primary w-100 mb-3"
                                             disabled={loading}
                                        >
                                             {loading ? 'Sending...' : 'Send Reset Link'}
                                        </button>
                                   </form>

                                   <div className="text-center">
                                        <button
                                             className="btn btn-link p-0"
                                             onClick={onSwitchToLogin}
                                        >
                                             Back to Login
                                        </button>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default ForgotPassword;