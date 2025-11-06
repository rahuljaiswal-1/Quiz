import React, { useState } from 'react';

const SimpleAuth = ({ onAuthenticated }) => {
     const [formData, setFormData] = useState({
          name: '',
          email: ''
     });

     const handleChange = (e) => {
          setFormData({
               ...formData,
               [e.target.name]: e.target.value
          });
     };

     const handleSubmit = (e) => {
          e.preventDefault();

          if (formData.name && formData.email) {
               const user = {
                    id: Date.now(),
                    name: formData.name,
                    email: formData.email
               };

               // Store user info locally
               localStorage.setItem('user', JSON.stringify(user));
               localStorage.setItem('token', 'demo-token');

               onAuthenticated(user);
          }
     };

     return (
          <div className="container mt-5">
               <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-4">
                         <div className="card shadow">
                              <div className="card-body p-4">
                                   <h3 className="card-title text-center mb-4">Quick Start</h3>
                                   <p className="text-muted text-center mb-4">
                                        Enter your details to start the quiz
                                   </p>

                                   <form onSubmit={handleSubmit}>
                                        <div className="mb-3">
                                             <label htmlFor="name" className="form-label">Your Name</label>
                                             <input
                                                  type="text"
                                                  className="form-control"
                                                  id="name"
                                                  name="name"
                                                  value={formData.name}
                                                  onChange={handleChange}
                                                  placeholder="Enter your name"
                                                  required
                                             />
                                        </div>

                                        <div className="mb-3">
                                             <label htmlFor="email" className="form-label">Email (optional)</label>
                                             <input
                                                  type="email"
                                                  className="form-control"
                                                  id="email"
                                                  name="email"
                                                  value={formData.email}
                                                  onChange={handleChange}
                                                  placeholder="Enter your email"
                                             />
                                        </div>

                                        <button
                                             type="submit"
                                             className="btn btn-primary w-100 mb-3"
                                        >
                                             Start Quiz
                                        </button>
                                   </form>

                                   <div className="text-center">
                                        <small className="text-muted">
                                             No registration required - just enter your name to begin!
                                        </small>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default SimpleAuth;