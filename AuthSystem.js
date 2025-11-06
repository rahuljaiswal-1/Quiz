import React, { useState } from 'react';

const AuthSystem = ({ onAuthenticated }) => {
     const [currentView, setCurrentView] = useState('signin');
     const [users, setUsers] = useState(() => {
          const savedUsers = localStorage.getItem('quizUsers');
          return savedUsers ? JSON.parse(savedUsers) : [];
     });

     const saveUsers = (updatedUsers) => {
          localStorage.setItem('quizUsers', JSON.stringify(updatedUsers));
          setUsers(updatedUsers);
     };

     const SignIn = () => {
          const [formData, setFormData] = useState({ email: '', password: '' });
          const [error, setError] = useState('');

          const handleChange = (e) => {
               setFormData({ ...formData, [e.target.name]: e.target.value });
          };

          const handleSubmit = (e) => {
               e.preventDefault();
               setError('');

               const user = users.find(u => u.email === formData.email && u.password === formData.password);

               if (user) {
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    localStorage.setItem('token', 'demo-token');
                    onAuthenticated(user);
               } else {
                    setError('Invalid email or password');
               }
          };

          return (
               <div className="card shadow">
                    <div className="card-body p-4">
                         <h3 className="card-title text-center mb-4">Sign In</h3>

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

                              <button type="submit" className="btn btn-primary w-100 mb-3">
                                   Sign In
                              </button>
                         </form>

                         <div className="text-center">
                              <button
                                   className="btn btn-link p-0 mb-2"
                                   onClick={() => setCurrentView('forgot')}
                              >
                                   🔑 Forgot Password?
                              </button>
                              <br />
                              <span className="text-muted">Don't have an account? </span>
                              <button
                                   className="btn btn-link p-0"
                                   onClick={() => setCurrentView('signup')}
                              >
                                   Sign Up
                              </button>
                         </div>
                    </div>
               </div>
          );
     };

     const SignUp = () => {
          const [formData, setFormData] = useState({
               name: '',
               email: '',
               password: '',
               confirmPassword: '',
               bio: ''
          });
          const [error, setError] = useState('');

          const handleChange = (e) => {
               setFormData({ ...formData, [e.target.name]: e.target.value });
          };

          const handleSubmit = (e) => {
               e.preventDefault();
               setError('');

               if (formData.password !== formData.confirmPassword) {
                    setError('Passwords do not match');
                    return;
               }

               if (users.find(u => u.email === formData.email)) {
                    setError('Email already exists');
                    return;
               }

               const newUser = {
                    id: Date.now(),
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    bio: formData.bio,
                    joinDate: new Date().toLocaleDateString(),
                    quizScores: []
               };

               const updatedUsers = [...users, newUser];
               saveUsers(updatedUsers);

               localStorage.setItem('currentUser', JSON.stringify(newUser));
               localStorage.setItem('token', 'demo-token');
               onAuthenticated(newUser);
          };

          return (
               <div className="card shadow">
                    <div className="card-body p-4">
                         <h3 className="card-title text-center mb-4">Sign Up</h3>

                         {error && (
                              <div className="alert alert-danger" role="alert">
                                   {error}
                              </div>
                         )}

                         <form onSubmit={handleSubmit}>
                              <div className="mb-3">
                                   <label htmlFor="name" className="form-label">Full Name</label>
                                   <input
                                        type="text"
                                        className="form-control"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                   />
                              </div>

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
                                        minLength="6"
                                   />
                              </div>

                              <div className="mb-3">
                                   <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                                   <input
                                        type="password"
                                        className="form-control"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                   />
                              </div>

                              <div className="mb-3">
                                   <label htmlFor="bio" className="form-label">Bio (Optional)</label>
                                   <textarea
                                        className="form-control"
                                        id="bio"
                                        name="bio"
                                        rows="3"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        placeholder="Tell us about yourself..."
                                   />
                              </div>

                              <button type="submit" className="btn btn-success w-100 mb-3">
                                   Sign Up
                              </button>
                         </form>

                         <div className="text-center">
                              <span className="text-muted">Already have an account? </span>
                              <button
                                   className="btn btn-link p-0"
                                   onClick={() => setCurrentView('signin')}
                              >
                                   Sign In
                              </button>
                         </div>
                    </div>
               </div>
          );
     };

     const ForgotPassword = () => {
          const [email, setEmail] = useState('');
          const [message, setMessage] = useState('');
          const [error, setError] = useState('');
          const [step, setStep] = useState('email'); // 'email' or 'reset'
          const [resetData, setResetData] = useState({
               securityAnswer: '',
               newPassword: '',
               confirmPassword: ''
          });

          const handleEmailSubmit = (e) => {
               e.preventDefault();
               setError('');
               setMessage('');

               const user = users.find(u => u.email === email);
               if (!user) {
                    setError('Email not found');
                    return;
               }

               setMessage(`Security question: What is your name? (Hint: ${user.name.charAt(0)}***)`);
               setStep('reset');
          };

          const handleResetSubmit = (e) => {
               e.preventDefault();
               setError('');

               const user = users.find(u => u.email === email);

               if (resetData.securityAnswer.toLowerCase() !== user.name.toLowerCase()) {
                    setError('Security answer is incorrect');
                    return;
               }

               if (resetData.newPassword !== resetData.confirmPassword) {
                    setError('Passwords do not match');
                    return;
               }

               if (resetData.newPassword.length < 6) {
                    setError('Password must be at least 6 characters');
                    return;
               }

               // Update user password
               const updatedUsers = users.map(u =>
                    u.email === email ? { ...u, password: resetData.newPassword } : u
               );
               saveUsers(updatedUsers);

               setMessage('Password reset successful! You can now sign in with your new password.');
               setTimeout(() => {
                    setCurrentView('signin');
               }, 2000);
          };

          const handleResetChange = (e) => {
               setResetData({ ...resetData, [e.target.name]: e.target.value });
          };

          return (
               <div className="card shadow">
                    <div className="card-body p-4">
                         <h3 className="card-title text-center mb-4">🔑 Reset Password</h3>

                         {error && (
                              <div className="alert alert-danger" role="alert">
                                   {error}
                              </div>
                         )}

                         {message && (
                              <div className="alert alert-info" role="alert">
                                   {message}
                              </div>
                         )}

                         {step === 'email' ? (
                              <form onSubmit={handleEmailSubmit}>
                                   <div className="mb-3">
                                        <label htmlFor="email" className="form-label">Email Address</label>
                                        <input
                                             type="email"
                                             className="form-control"
                                             id="email"
                                             value={email}
                                             onChange={(e) => setEmail(e.target.value)}
                                             placeholder="Enter your registered email"
                                             required
                                        />
                                        <div className="form-text">
                                             We'll ask you a security question to verify your identity.
                                        </div>
                                   </div>

                                   <button type="submit" className="btn btn-primary w-100 mb-3">
                                        Continue
                                   </button>
                              </form>
                         ) : (
                              <form onSubmit={handleResetSubmit}>
                                   <div className="mb-3">
                                        <label htmlFor="securityAnswer" className="form-label">Security Answer</label>
                                        <input
                                             type="text"
                                             className="form-control"
                                             id="securityAnswer"
                                             name="securityAnswer"
                                             value={resetData.securityAnswer}
                                             onChange={handleResetChange}
                                             placeholder="Enter your full name"
                                             required
                                        />
                                   </div>

                                   <div className="mb-3">
                                        <label htmlFor="newPassword" className="form-label">New Password</label>
                                        <input
                                             type="password"
                                             className="form-control"
                                             id="newPassword"
                                             name="newPassword"
                                             value={resetData.newPassword}
                                             onChange={handleResetChange}
                                             required
                                             minLength="6"
                                        />
                                   </div>

                                   <div className="mb-3">
                                        <label htmlFor="confirmPassword" className="form-label">Confirm New Password</label>
                                        <input
                                             type="password"
                                             className="form-control"
                                             id="confirmPassword"
                                             name="confirmPassword"
                                             value={resetData.confirmPassword}
                                             onChange={handleResetChange}
                                             required
                                        />
                                   </div>

                                   <button type="submit" className="btn btn-success w-100 mb-3">
                                        Reset Password
                                   </button>
                              </form>
                         )}

                         <div className="text-center">
                              <button
                                   className="btn btn-link p-0"
                                   onClick={() => setCurrentView('signin')}
                              >
                                   ← Back to Sign In
                              </button>
                         </div>
                    </div>
               </div>
          );
     };

     const renderCurrentView = () => {
          switch (currentView) {
               case 'signin':
                    return <SignIn />;
               case 'signup':
                    return <SignUp />;
               case 'forgot':
                    return <ForgotPassword />;
               default:
                    return <SignIn />;
          }
     };

     return (
          <div className="container mt-5">
               <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                         {renderCurrentView()}
                    </div>
               </div>
          </div>
     );
};

export default AuthSystem;