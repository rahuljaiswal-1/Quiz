import React from 'react';
import './HomePage.css';

const HomePage = ({ user, onStartQuiz }) => {
     return (
          <div className="home-page">
               {/* Hero Section */}
               <section className="hero-section bg-primary text-white py-5">
                    <div className="container">
                         <div className="row align-items-center">
                              <div className="col-lg-6">
                                   <h1 className="display-4 fw-bold mb-4">
                                        {user ? `Welcome back, ${user.name}!` : 'Master Your Skills with'}
                                        {!user && <span className="text-warning"> Quiz App</span>}
                                   </h1>
                                   {user && (
                                        <h2 className="h3 text-warning mb-4">Ready for your next challenge?</h2>
                                   )}
                                   <p className="lead mb-4">
                                        Prepare for competitive exams with our comprehensive question bank covering
                                        English, Reasoning, Mathematics, Quantitative Aptitude, and General Awareness.
                                   </p>
                                   <div className="d-flex flex-wrap gap-3">
                                        <button
                                             className="btn btn-warning btn-lg px-4"
                                             onClick={onStartQuiz}
                                        >
                                             🚀 Start Quiz Now
                                        </button>
                                        <button
                                             className="btn btn-outline-light btn-lg px-4"
                                             onClick={() => {
                                                  const categoriesSection = document.getElementById('categories-section');
                                                  if (categoriesSection) {
                                                       categoriesSection.scrollIntoView({ behavior: 'smooth' });
                                                  }
                                             }}
                                        >
                                             📚 Browse Categories
                                        </button>
                                   </div>
                              </div>
                              <div className="col-lg-6 text-center">
                                   <div className="hero-image mt-4 mt-lg-0">
                                        <div className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center"
                                             style={{ width: '200px', height: '200px' }}>
                                             <span style={{ fontSize: '4rem' }}>🧠</span>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </section>

               {/* Features Section */}
               <section className="features-section py-5">
                    <div className="container">
                         <div className="text-center mb-5">
                              <h2 className="fw-bold">Why Choose Our Quiz Platform?</h2>
                              <p className="text-muted">Comprehensive preparation for all competitive exams</p>
                         </div>

                         <div className="row g-4">
                              <div className="col-md-6 col-lg-3">
                                   <div className="feature-card card h-100 border-0 shadow-sm text-center p-4">
                                        <div className="feature-icon mb-3">
                                             <span style={{ fontSize: '3rem' }}>📚</span>
                                        </div>
                                        <h5 className="fw-bold">100+ Questions</h5>
                                        <p className="text-muted">Comprehensive question bank covering all major topics</p>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-3">
                                   <div className="feature-card card h-100 border-0 shadow-sm text-center p-4">
                                        <div className="feature-icon mb-3">
                                             <span style={{ fontSize: '3rem' }}>🎯</span>
                                        </div>
                                        <h5 className="fw-bold">5 Categories</h5>
                                        <p className="text-muted">English, Reasoning, Maths, Quantitative & General Awareness</p>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-3">
                                   <div className="feature-card card h-100 border-0 shadow-sm text-center p-4">
                                        <div className="feature-icon mb-3">
                                             <span style={{ fontSize: '3rem' }}>📊</span>
                                        </div>
                                        <h5 className="fw-bold">Progress Tracking</h5>
                                        <p className="text-muted">Track your performance and improvement over time</p>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-3">
                                   <div className="feature-card card h-100 border-0 shadow-sm text-center p-4">
                                        <div className="feature-icon mb-3">
                                             <span style={{ fontSize: '3rem' }}>📱</span>
                                        </div>
                                        <h5 className="fw-bold">Mobile Friendly</h5>
                                        <p className="text-muted">Practice anywhere, anytime on any device</p>
                                   </div>
                              </div>
                         </div>
                    </div>
               </section>

               {/* Categories Section */}
               <section id="categories-section" className="categories-section py-5 bg-light">
                    <div className="container">
                         <div className="text-center mb-5">
                              <h2 className="fw-bold">Explore Categories</h2>
                              <p className="text-muted">Choose your area of focus and start practicing</p>
                         </div>

                         <div className="row g-4">
                              <div className="col-md-6 col-lg-4">
                                   <div className="category-card card border-0 shadow-sm h-100">
                                        <div className="card-body p-4">
                                             <div className="d-flex align-items-center mb-3">
                                                  <span className="me-3" style={{ fontSize: '2rem' }}>📝</span>
                                                  <h5 className="fw-bold mb-0 text-primary">English</h5>
                                             </div>
                                             <p className="text-muted mb-3">Grammar, Vocabulary, Comprehension</p>
                                             <ul className="list-unstyled small text-muted">
                                                  <li>✓ Synonyms & Antonyms</li>
                                                  <li>✓ Grammar Rules</li>
                                                  <li>✓ Sentence Formation</li>
                                                  <li>✓ Reading Comprehension</li>
                                             </ul>
                                             <span className="badge bg-primary">20 Questions</span>
                                        </div>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-4">
                                   <div className="category-card card border-0 shadow-sm h-100">
                                        <div className="card-body p-4">
                                             <div className="d-flex align-items-center mb-3">
                                                  <span className="me-3" style={{ fontSize: '2rem' }}>🧩</span>
                                                  <h5 className="fw-bold mb-0 text-success">Reasoning</h5>
                                             </div>
                                             <p className="text-muted mb-3">Logical & Analytical Reasoning</p>
                                             <ul className="list-unstyled small text-muted">
                                                  <li>✓ Pattern Recognition</li>
                                                  <li>✓ Coding-Decoding</li>
                                                  <li>✓ Analogies</li>
                                                  <li>✓ Logical Sequences</li>
                                             </ul>
                                             <span className="badge bg-success">20 Questions</span>
                                        </div>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-4">
                                   <div className="category-card card border-0 shadow-sm h-100">
                                        <div className="card-body p-4">
                                             <div className="d-flex align-items-center mb-3">
                                                  <span className="me-3" style={{ fontSize: '2rem' }}>🔢</span>
                                                  <h5 className="fw-bold mb-0 text-warning">Mathematics</h5>
                                             </div>
                                             <p className="text-muted mb-3">Algebra, Geometry, Trigonometry</p>
                                             <ul className="list-unstyled small text-muted">
                                                  <li>✓ Basic Arithmetic</li>
                                                  <li>✓ Algebraic Equations</li>
                                                  <li>✓ Geometry Problems</li>
                                                  <li>✓ Trigonometric Functions</li>
                                             </ul>
                                             <span className="badge bg-warning">20 Questions</span>
                                        </div>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-4">
                                   <div className="category-card card border-0 shadow-sm h-100">
                                        <div className="card-body p-4">
                                             <div className="d-flex align-items-center mb-3">
                                                  <span className="me-3" style={{ fontSize: '2rem' }}>📈</span>
                                                  <h5 className="fw-bold mb-0 text-info">Quantitative</h5>
                                             </div>
                                             <p className="text-muted mb-3">Aptitude & Problem Solving</p>
                                             <ul className="list-unstyled small text-muted">
                                                  <li>✓ Time & Work</li>
                                                  <li>✓ Profit & Loss</li>
                                                  <li>✓ Ratios & Proportions</li>
                                                  <li>✓ Percentages</li>
                                             </ul>
                                             <span className="badge bg-info">20 Questions</span>
                                        </div>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-4">
                                   <div className="category-card card border-0 shadow-sm h-100">
                                        <div className="card-body p-4">
                                             <div className="d-flex align-items-center mb-3">
                                                  <span className="me-3" style={{ fontSize: '2rem' }}>🌍</span>
                                                  <h5 className="fw-bold mb-0 text-danger">General Awareness</h5>
                                             </div>
                                             <p className="text-muted mb-3">Current Affairs & General Knowledge</p>
                                             <ul className="list-unstyled small text-muted">
                                                  <li>✓ Current Affairs</li>
                                                  <li>✓ History & Geography</li>
                                                  <li>✓ Science & Technology</li>
                                                  <li>✓ Sports & Culture</li>
                                             </ul>
                                             <span className="badge bg-danger">20 Questions</span>
                                        </div>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-4">
                                   <div className="category-card card border-0 shadow-sm h-100 border-primary">
                                        <div className="card-body p-4 text-center">
                                             <div className="mb-3">
                                                  <span style={{ fontSize: '3rem' }}>🎯</span>
                                             </div>
                                             <h5 className="fw-bold text-primary">Mixed Practice</h5>
                                             <p className="text-muted mb-3">All categories combined</p>
                                             <button
                                                  className="btn btn-primary"
                                                  onClick={onStartQuiz}
                                             >
                                                  Start Mixed Quiz
                                             </button>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </section>

               {/* Statistics Section */}
               <section className="stats-section py-5">
                    <div className="container">
                         {user && user.quizScores && user.quizScores.length > 0 ? (
                              <>
                                   <div className="text-center mb-4">
                                        <h3 className="fw-bold">Your Progress</h3>
                                        <p className="text-muted">Keep up the great work!</p>
                                   </div>
                                   <div className="row text-center">
                                        <div className="col-6 col-md-3 mb-4">
                                             <div className="stat-item">
                                                  <h3 className="fw-bold text-primary mb-2">{user.quizScores.length}</h3>
                                                  <p className="text-muted">Quizzes Taken</p>
                                             </div>
                                        </div>
                                        <div className="col-6 col-md-3 mb-4">
                                             <div className="stat-item">
                                                  <h3 className="fw-bold text-success mb-2">
                                                       {Math.round(user.quizScores.reduce((sum, score) => sum + score.percentage, 0) / user.quizScores.length)}%
                                                  </h3>
                                                  <p className="text-muted">Average Score</p>
                                             </div>
                                        </div>
                                        <div className="col-6 col-md-3 mb-4">
                                             <div className="stat-item">
                                                  <h3 className="fw-bold text-warning mb-2">
                                                       {Math.max(...user.quizScores.map(score => score.percentage))}%
                                                  </h3>
                                                  <p className="text-muted">Best Score</p>
                                             </div>
                                        </div>
                                        <div className="col-6 col-md-3 mb-4">
                                             <div className="stat-item">
                                                  <h3 className="fw-bold text-info mb-2">{user.joinDate}</h3>
                                                  <p className="text-muted">Member Since</p>
                                             </div>
                                        </div>
                                   </div>
                              </>
                         ) : (
                              <div className="row text-center">
                                   <div className="col-6 col-md-3 mb-4">
                                        <div className="stat-item">
                                             <h3 className="fw-bold text-primary mb-2">100+</h3>
                                             <p className="text-muted">Questions</p>
                                        </div>
                                   </div>
                                   <div className="col-6 col-md-3 mb-4">
                                        <div className="stat-item">
                                             <h3 className="fw-bold text-success mb-2">5</h3>
                                             <p className="text-muted">Categories</p>
                                        </div>
                                   </div>
                                   <div className="col-6 col-md-3 mb-4">
                                        <div className="stat-item">
                                             <h3 className="fw-bold text-warning mb-2">24/7</h3>
                                             <p className="text-muted">Available</p>
                                        </div>
                                   </div>
                                   <div className="col-6 col-md-3 mb-4">
                                        <div className="stat-item">
                                             <h3 className="fw-bold text-info mb-2">Free</h3>
                                             <p className="text-muted">Practice</p>
                                        </div>
                                   </div>
                              </div>
                         )}
                    </div>
               </section>

               {/* CTA Section */}
               <section className="cta-section py-5 bg-primary text-white">
                    <div className="container text-center">
                         <h2 className="fw-bold mb-3">
                              {user ? 'Ready for Your Next Challenge?' : 'Ready to Test Your Knowledge?'}
                         </h2>
                         <p className="lead mb-4">
                              {user
                                   ? 'Continue your learning journey and improve your scores!'
                                   : 'Join thousands of students preparing for competitive exams'
                              }
                         </p>
                         <button
                              className="btn btn-warning btn-lg px-5"
                              onClick={onStartQuiz}
                         >
                              🚀 {user ? 'Take Another Quiz' : 'Start Your First Quiz'}
                         </button>
                    </div>
               </section>
          </div>
     );
};

export default HomePage;