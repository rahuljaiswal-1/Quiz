import React from 'react';
import LocationMap from './LocationMap';
import DemoMap from './DemoMap';

const Footer = ({ user }) => {
     return (
          <footer className="bg-dark text-light py-4 mt-auto">
               <div className="container">
                    {/* Location Map Section - Always show, but content depends on user login */}
                    <div className="row mb-4">
                         <div className="col-12">
                              <div className="map-section-header text-center mb-3">
                                   <h5 className="text-light mb-2">📍 Location Map</h5>
                                   <p className="text-muted small mb-0">
                                        {user ? 'Your current location is displayed below' : 'See how location mapping works - log in to enable your personal map'}
                                   </p>
                              </div>
                              {user ? <LocationMap user={user} /> : <DemoMap />}
                         </div>
                    </div>

                    <div className="footer-content row">
                         <div className="col-12 col-md-4 mb-3 mb-md-0 text-center text-md-start">
                              <h5 className="mb-3">🧠 Quiz App</h5>
                              <p className="mb-2">Test your knowledge with our interactive quizzes!</p>
                              <p className="text-muted small">Challenge yourself and learn something new.</p>
                         </div>

                         <div className="col-6 col-md-4 mb-3 mb-md-0 text-center text-md-start">
                              <h6 className="mb-3">Quick Links</h6>
                              <ul className="list-unstyled">
                                   <li><a href="#home" className="text-light text-decoration-none">Home</a></li>
                                   <li><a href="#quiz" className="text-light text-decoration-none">Take Quiz</a></li>
                                   <li><a href="#results" className="text-light text-decoration-none">Results</a></li>
                                   <li><a href="#about" className="text-light text-decoration-none">About</a></li>
                              </ul>
                         </div>

                         <div className="col-6 col-md-4 text-center text-md-start">
                              <h6 className="mb-3">Connect</h6>
                              <div className="footer-links d-flex gap-3 justify-content-center justify-content-md-start">
                                   <a href="#" className="text-light">
                                        📘
                                   </a>
                                   <a href="#" className="text-light">
                                        🐦
                                   </a>
                                   <a href="#" className="text-light">
                                        💼
                                   </a>
                                   <a href="#" className="text-light">
                                        🐙
                                   </a>
                              </div>
                         </div>
                    </div>

                    <hr className="my-4" />

                    <div className="row align-items-center">
                         <div className="col-md-6">
                              <p className="mb-0 text-muted small">
                                   © 2024 Quiz App. All rights reserved.
                              </p>
                         </div>
                         <div className="col-md-6 text-md-end">
                              <p className="mb-0 text-muted small">
                                   Made with ❤️ for learning
                              </p>
                         </div>
                    </div>
               </div>
          </footer>
     );
};

export default Footer;