import React, { useState, useEffect, useRef } from 'react';

const Navbar = ({ user, onLogout, onShowProfile, onNavigate, currentPage }) => {
     const [dropdownOpen, setDropdownOpen] = useState(false);
     const dropdownRef = useRef(null);

     const toggleDropdown = () => {
          setDropdownOpen(!dropdownOpen);
     };

     const handleLogout = () => {
          setDropdownOpen(false);
          onLogout();
     };

     const handleShowProfile = () => {
          setDropdownOpen(false);
          if (onShowProfile) {
               onShowProfile();
          }
     };

     const handleNavigation = (page) => {
          if (onNavigate) {
               onNavigate(page);
          }
     };

     // Close dropdown when clicking outside
     useEffect(() => {
          const handleClickOutside = (event) => {
               if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                    setDropdownOpen(false);
               }
          };

          document.addEventListener('mousedown', handleClickOutside);
          return () => {
               document.removeEventListener('mousedown', handleClickOutside);
          };
     }, []);

     return (
          <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
               <div className="container">
                    <a className="navbar-brand fw-bold" href="#home">
                         🧠 Quiz App
                    </a>

                    <button
                         className="navbar-toggler"
                         type="button"
                         data-bs-toggle="collapse"
                         data-bs-target="#navbarNav"
                    >
                         <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNav">
                         <ul className="navbar-nav ms-auto">
                              <li className="nav-item">
                                   <button
                                        className={`nav-link btn btn-link border-0 ${currentPage === 'home' ? 'active fw-bold' : ''}`}
                                        onClick={() => handleNavigation('home')}
                                   >
                                        🏠 Home
                                   </button>
                              </li>
                              {user && (
                                   <>
                                        <li className="nav-item">
                                             <button
                                                  className={`nav-link btn btn-link border-0 ${currentPage === 'quiz' ? 'active fw-bold' : ''}`}
                                                  onClick={() => handleNavigation('quiz')}
                                             >
                                                  🎯 Take Quiz
                                             </button>
                                        </li>
                                   </>
                              )}
                              <li className="nav-item">
                                   <button
                                        className={`nav-link btn btn-link border-0 ${currentPage === 'about' ? 'active fw-bold' : ''}`}
                                        onClick={() => handleNavigation('about')}
                                   >
                                        ℹ️ About
                                   </button>
                              </li>
                              {user ? (
                                   <li className="nav-item dropdown position-relative" ref={dropdownRef}>
                                        <button
                                             className="nav-link dropdown-toggle btn btn-link text-white text-decoration-none border-0 p-2 d-flex align-items-center"
                                             onClick={toggleDropdown}
                                             style={{ background: 'none' }}
                                        >
                                             {user.profileImage ? (
                                                  <img
                                                       src={user.profileImage}
                                                       alt={`${user.name}'s profile`}
                                                       className="rounded-circle me-2"
                                                       style={{
                                                            width: '32px',
                                                            height: '32px',
                                                            objectFit: 'cover',
                                                            border: '2px solid white'
                                                       }}
                                                  />
                                             ) : (
                                                  <span className="me-2">👤</span>
                                             )}
                                             {user.name}
                                        </button>
                                        {dropdownOpen && (
                                             <ul className="dropdown-menu dropdown-menu-end show position-absolute"
                                                  style={{
                                                       right: 0,
                                                       top: '100%',
                                                       minWidth: '160px',
                                                       zIndex: 1000
                                                  }}>
                                                  <li>
                                                       <button
                                                            className="dropdown-item"
                                                            onClick={handleShowProfile}
                                                       >
                                                            👤 Profile
                                                       </button>
                                                  </li>
                                                  <li><hr className="dropdown-divider" /></li>
                                                  <li>
                                                       <button
                                                            className="dropdown-item text-danger"
                                                            onClick={handleLogout}
                                                       >
                                                            🚪 Logout
                                                       </button>
                                                  </li>
                                             </ul>
                                        )}
                                   </li>
                              ) : (
                                   <li className="nav-item">
                                        <a className="nav-link" href="#login">Login</a>
                                   </li>
                              )}
                         </ul>
                    </div>
               </div>
          </nav>
     );
};

export default Navbar;