import React from 'react';

const AboutPage = () => {
     return (
          <div className="about-page">
               {/* Hero Section */}
               <section className="about-hero py-5 bg-gradient" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                    <div className="container text-white text-center">
                         <h1 className="display-4 fw-bold mb-4">About Quiz App</h1>
                         <p className="lead">Empowering students with comprehensive exam preparation</p>
                    </div>
               </section>

               {/* Mission Section */}
               <section className="mission-section py-5">
                    <div className="container">
                         <div className="row align-items-center">
                              <div className="col-lg-6">
                                   <h2 className="fw-bold mb-4">Our Mission</h2>
                                   <p className="lead text-muted mb-4">
                                        To provide accessible, high-quality educational resources that help students
                                        excel in competitive examinations and achieve their career goals.
                                   </p>
                                   <p className="mb-4">
                                        We believe that quality education should be available to everyone, regardless
                                        of their background or location. Our platform is designed to make learning
                                        engaging, effective, and enjoyable.
                                   </p>
                                   <div className="row g-3">
                                        <div className="col-6">
                                             <div className="d-flex align-items-center">
                                                  <span className="me-2" style={{ fontSize: '1.5rem' }}>🎯</span>
                                                  <span className="fw-bold">Quality Content</span>
                                             </div>
                                        </div>
                                        <div className="col-6">
                                             <div className="d-flex align-items-center">
                                                  <span className="me-2" style={{ fontSize: '1.5rem' }}>📱</span>
                                                  <span className="fw-bold">Mobile Learning</span>
                                             </div>
                                        </div>
                                        <div className="col-6">
                                             <div className="d-flex align-items-center">
                                                  <span className="me-2" style={{ fontSize: '1.5rem' }}>🆓</span>
                                                  <span className="fw-bold">Free Access</span>
                                             </div>
                                        </div>
                                        <div className="col-6">
                                             <div className="d-flex align-items-center">
                                                  <span className="me-2" style={{ fontSize: '1.5rem' }}>📊</span>
                                                  <span className="fw-bold">Progress Tracking</span>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                              <div className="col-lg-6 text-center">
                                   <div className="mission-image mt-4 mt-lg-0">
                                        <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center text-white"
                                             style={{ width: '250px', height: '250px' }}>
                                             <span style={{ fontSize: '5rem' }}>🎓</span>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </section>

               {/* Features Section */}
               <section className="features-section py-5 bg-light">
                    <div className="container">
                         <div className="text-center mb-5">
                              <h2 className="fw-bold">What Makes Us Different</h2>
                              <p className="text-muted">Comprehensive features designed for effective learning</p>
                         </div>

                         <div className="row g-4">
                              <div className="col-md-6 col-lg-4">
                                   <div className="feature-card card border-0 shadow-sm h-100 p-4">
                                        <div className="text-center mb-3">
                                             <div className="feature-icon bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                                                  style={{ width: '60px', height: '60px' }}>
                                                  <span style={{ fontSize: '1.5rem' }}>📚</span>
                                             </div>
                                        </div>
                                        <h5 className="fw-bold text-center mb-3">Comprehensive Content</h5>
                                        <p className="text-muted text-center">
                                             100+ carefully curated questions covering all major competitive exam topics
                                             including English, Reasoning, Mathematics, Quantitative Aptitude, and General Awareness.
                                        </p>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-4">
                                   <div className="feature-card card border-0 shadow-sm h-100 p-4">
                                        <div className="text-center mb-3">
                                             <div className="feature-icon bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                                                  style={{ width: '60px', height: '60px' }}>
                                                  <span style={{ fontSize: '1.5rem' }}>🎯</span>
                                             </div>
                                        </div>
                                        <h5 className="fw-bold text-center mb-3">Adaptive Learning</h5>
                                        <p className="text-muted text-center">
                                             Choose your preferred categories and number of questions. Our system adapts
                                             to your learning pace and provides personalized quiz experiences.
                                        </p>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-4">
                                   <div className="feature-card card border-0 shadow-sm h-100 p-4">
                                        <div className="text-center mb-3">
                                             <div className="feature-icon bg-warning text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                                                  style={{ width: '60px', height: '60px' }}>
                                                  <span style={{ fontSize: '1.5rem' }}>📊</span>
                                             </div>
                                        </div>
                                        <h5 className="fw-bold text-center mb-3">Performance Analytics</h5>
                                        <p className="text-muted text-center">
                                             Track your progress with detailed analytics. Monitor your scores,
                                             identify weak areas, and see your improvement over time.
                                        </p>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-4">
                                   <div className="feature-card card border-0 shadow-sm h-100 p-4">
                                        <div className="text-center mb-3">
                                             <div className="feature-icon bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                                                  style={{ width: '60px', height: '60px' }}>
                                                  <span style={{ fontSize: '1.5rem' }}>📱</span>
                                             </div>
                                        </div>
                                        <h5 className="fw-bold text-center mb-3">Mobile Responsive</h5>
                                        <p className="text-muted text-center">
                                             Practice anywhere, anytime. Our platform is fully optimized for mobile devices,
                                             tablets, and desktops for seamless learning experience.
                                        </p>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-4">
                                   <div className="feature-card card border-0 shadow-sm h-100 p-4">
                                        <div className="text-center mb-3">
                                             <div className="feature-icon bg-danger text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                                                  style={{ width: '60px', height: '60px' }}>
                                                  <span style={{ fontSize: '1.5rem' }}>🔒</span>
                                             </div>
                                        </div>
                                        <h5 className="fw-bold text-center mb-3">Secure & Private</h5>
                                        <p className="text-muted text-center">
                                             Your data is safe with us. We use secure authentication and store your
                                             progress locally to ensure privacy and data protection.
                                        </p>
                                   </div>
                              </div>

                              <div className="col-md-6 col-lg-4">
                                   <div className="feature-card card border-0 shadow-sm h-100 p-4">
                                        <div className="text-center mb-3">
                                             <div className="feature-icon bg-secondary text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                                                  style={{ width: '60px', height: '60px' }}>
                                                  <span style={{ fontSize: '1.5rem' }}>🆓</span>
                                             </div>
                                        </div>
                                        <h5 className="fw-bold text-center mb-3">Completely Free</h5>
                                        <p className="text-muted text-center">
                                             Access all features without any cost. No hidden fees, no subscriptions.
                                             Quality education should be accessible to everyone.
                                        </p>
                                   </div>
                              </div>
                         </div>
                    </div>
               </section>

               {/* Team Section */}
               <section className="team-section py-5">
                    <div className="container">
                         <div className="text-center mb-5">
                              <h2 className="fw-bold">Our Commitment</h2>
                              <p className="text-muted">Dedicated to your success</p>
                         </div>

                         <div className="row justify-content-center">
                              <div className="col-lg-8">
                                   <div className="card border-0 shadow-lg">
                                        <div className="card-body p-5 text-center">
                                             <div className="mb-4">
                                                  <span style={{ fontSize: '4rem' }}>🤝</span>
                                             </div>
                                             <h4 className="fw-bold mb-4">Our Promise to You</h4>
                                             <p className="lead text-muted mb-4">
                                                  We are committed to continuously improving our platform based on your feedback.
                                                  Our goal is to help you achieve your dreams through quality education and practice.
                                             </p>
                                             <div className="row g-4">
                                                  <div className="col-md-4">
                                                       <h5 className="fw-bold text-primary">Quality</h5>
                                                       <p className="small text-muted">High-standard questions and content</p>
                                                  </div>
                                                  <div className="col-md-4">
                                                       <h5 className="fw-bold text-success">Innovation</h5>
                                                       <p className="small text-muted">Latest technology for better learning</p>
                                                  </div>
                                                  <div className="col-md-4">
                                                       <h5 className="fw-bold text-warning">Support</h5>
                                                       <p className="small text-muted">Always here to help you succeed</p>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </section>

               {/* Statistics Section */}
               <section className="stats-section py-5 bg-primary text-white">
                    <div className="container">
                         <div className="row text-center">
                              <div className="col-6 col-md-3 mb-4">
                                   <h3 className="fw-bold mb-2">100+</h3>
                                   <p>Practice Questions</p>
                              </div>
                              <div className="col-6 col-md-3 mb-4">
                                   <h3 className="fw-bold mb-2">5</h3>
                                   <p>Subject Categories</p>
                              </div>
                              <div className="col-6 col-md-3 mb-4">
                                   <h3 className="fw-bold mb-2">100%</h3>
                                   <p>Free Access</p>
                              </div>
                              <div className="col-6 col-md-3 mb-4">
                                   <h3 className="fw-bold mb-2">24/7</h3>
                                   <p>Available</p>
                              </div>
                         </div>
                    </div>
               </section>

               {/* Contact Section */}
               <section className="contact-section py-5">
                    <div className="container">
                         <div className="row justify-content-center">
                              <div className="col-lg-8 text-center">
                                   <h2 className="fw-bold mb-4">Get in Touch</h2>
                                   <p className="lead text-muted mb-4">
                                        Have questions or suggestions? We'd love to hear from you!
                                   </p>
                                   <div className="row g-4">
                                        <div className="col-md-4">
                                             <div className="contact-item">
                                                  <div className="mb-3">
                                                       <span style={{ fontSize: '2rem' }}>📧</span>
                                                  </div>
                                                  <h6 className="fw-bold">Email</h6>
                                                  <p className="text-muted small">support@quizapp.com</p>
                                             </div>
                                        </div>
                                        <div className="col-md-4">
                                             <div className="contact-item">
                                                  <div className="mb-3">
                                                       <span style={{ fontSize: '2rem' }}>💬</span>
                                                  </div>
                                                  <h6 className="fw-bold">Feedback</h6>
                                                  <p className="text-muted small">feedback@quizapp.com</p>
                                             </div>
                                        </div>
                                        <div className="col-md-4">
                                             <div className="contact-item">
                                                  <div className="mb-3">
                                                       <span style={{ fontSize: '2rem' }}>🌐</span>
                                                  </div>
                                                  <h6 className="fw-bold">Website</h6>
                                                  <p className="text-muted small">www.quizapp.com</p>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </section>
          </div>
     );
};

export default AboutPage;