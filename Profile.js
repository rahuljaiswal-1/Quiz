import React, { useState } from 'react';
import './Profile.css';

const Profile = ({ user, onUpdateUser, onClose }) => {
     const [isEditing, setIsEditing] = useState(false);
     const [formData, setFormData] = useState({
          name: user.name,
          email: user.email,
          bio: user.bio || ''
     });
     const [profileImage, setProfileImage] = useState(user.profileImage || null);
     const [imagePreview, setImagePreview] = useState(user.profileImage || null);
     const [uploadingImage, setUploadingImage] = useState(false);
     const [dragOver, setDragOver] = useState(false);

     const handleChange = (e) => {
          setFormData({ ...formData, [e.target.name]: e.target.value });
     };

     const processImageFile = (file) => {
          // Validate file type
          if (!file.type.startsWith('image/')) {
               alert('Please select an image file');
               return;
          }

          // Validate file size (max 5MB)
          if (file.size > 5 * 1024 * 1024) {
               alert('Image size should be less than 5MB');
               return;
          }

          setUploadingImage(true);

          const reader = new FileReader();
          reader.onload = (event) => {
               const imageDataUrl = event.target.result;
               setProfileImage(imageDataUrl);
               setImagePreview(imageDataUrl);
               setUploadingImage(false);

               // Auto-save the image
               const updatedUser = { ...user, profileImage: imageDataUrl };
               updateUserData(updatedUser);
          };
          reader.readAsDataURL(file);
     };

     const handleImageUpload = (e) => {
          const file = e.target.files[0];
          if (file) {
               processImageFile(file);
          }
     };

     const handleDragOver = (e) => {
          e.preventDefault();
          setDragOver(true);
     };

     const handleDragLeave = (e) => {
          e.preventDefault();
          setDragOver(false);
     };

     const handleDrop = (e) => {
          e.preventDefault();
          setDragOver(false);

          const files = e.dataTransfer.files;
          if (files.length > 0) {
               processImageFile(files[0]);
          }
     };

     const removeImage = () => {
          setProfileImage(null);
          setImagePreview(null);
          const updatedUser = { ...user, profileImage: null };
          updateUserData(updatedUser);
     };

     const updateUserData = (updatedUser) => {
          // Update in localStorage
          const users = JSON.parse(localStorage.getItem('quizUsers') || '[]');
          const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
          localStorage.setItem('quizUsers', JSON.stringify(updatedUsers));
          localStorage.setItem('currentUser', JSON.stringify(updatedUser));
          onUpdateUser(updatedUser);
     };

     const handleSubmit = (e) => {
          e.preventDefault();

          const updatedUser = { ...user, ...formData, profileImage: profileImage };
          updateUserData(updatedUser);
          setIsEditing(false);
     };

     const getQuizStats = () => {
          const scores = user.quizScores || [];
          if (scores.length === 0) return { total: 0, average: 0, best: 0 };

          const total = scores.length;
          const average = scores.reduce((sum, score) => sum + score.percentage, 0) / total;
          const best = Math.max(...scores.map(score => score.percentage));

          return { total, average: Math.round(average), best };
     };

     const stats = getQuizStats();

     return (
          <div className="container mt-4">
               <div className="row justify-content-center">
                    <div className="col-12 col-lg-10 col-xl-8">
                         <div className="card shadow">
                              <div className="card-header bg-primary text-white d-flex flex-column flex-sm-row justify-content-between align-items-center">
                                   <h4 className="mb-2 mb-sm-0">👤 User Profile</h4>
                                   <button className="btn btn-light btn-sm" onClick={onClose}>
                                        ✕ Close
                                   </button>
                              </div>

                              <div className="card-body">
                                   {!isEditing ? (
                                        <div>
                                             <div className="row mb-4">
                                                  <div className="col-12 col-md-4 text-center mb-3 mb-md-0">
                                                       <div className="profile-image-container position-relative d-inline-block">
                                                            {profileImage || user.profileImage ? (
                                                                 <img
                                                                      src={profileImage || user.profileImage}
                                                                      alt={`${user.name}'s profile`}
                                                                      className="profile-image rounded-circle"
                                                                      style={{
                                                                           width: '120px',
                                                                           height: '120px',
                                                                           objectFit: 'cover',
                                                                           border: '4px solid #0d6efd',
                                                                           boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                                                                      }}
                                                                 />
                                                            ) : (
                                                                 <div className="profile-avatar bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                                                                      style={{
                                                                           width: '120px',
                                                                           height: '120px',
                                                                           fontSize: '3rem',
                                                                           border: '4px solid #0d6efd',
                                                                           boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                                                                      }}>
                                                                      {user.name.charAt(0).toUpperCase()}
                                                                 </div>
                                                            )}

                                                            {/* Image Upload/Edit Button */}
                                                            <div className="image-upload-btn position-absolute" style={{ bottom: '5px', right: '5px' }}>
                                                                 <label htmlFor="imageUpload" className="btn btn-primary btn-sm rounded-circle p-2" style={{ cursor: 'pointer' }}>
                                                                      📷
                                                                      <input
                                                                           type="file"
                                                                           id="imageUpload"
                                                                           accept="image/*"
                                                                           onChange={handleImageUpload}
                                                                           style={{ display: 'none' }}
                                                                      />
                                                                 </label>
                                                            </div>

                                                            {/* Remove Image Button */}
                                                            {(profileImage || user.profileImage) && (
                                                                 <button
                                                                      className="btn btn-danger btn-sm rounded-circle position-absolute"
                                                                      style={{ top: '5px', right: '5px', width: '30px', height: '30px', padding: '0' }}
                                                                      onClick={removeImage}
                                                                      title="Remove photo"
                                                                 >
                                                                      ✕
                                                                 </button>
                                                            )}

                                                            {/* Upload Progress */}
                                                            {uploadingImage && (
                                                                 <div className="position-absolute top-50 start-50 translate-middle">
                                                                      <div className="spinner-border text-primary" role="status">
                                                                           <span className="visually-hidden">Uploading...</span>
                                                                      </div>
                                                                 </div>
                                                            )}
                                                       </div>
                                                  </div>
                                                  <div className="col-12 col-md-8 text-center text-md-start">
                                                       <h3>{user.name}</h3>
                                                       <p className="text-muted">{user.email}</p>
                                                       <p className="text-muted">
                                                            <small>📅 Joined: {user.joinDate}</small>
                                                       </p>
                                                       {user.bio && (
                                                            <div className="mt-3">
                                                                 <h6>About Me:</h6>
                                                                 <p className="text-muted">{user.bio}</p>
                                                            </div>
                                                       )}
                                                  </div>
                                             </div>

                                             <div className="row mb-4">
                                                  <div className="col-md-12">
                                                       <h5>📊 Quiz Statistics</h5>
                                                       <div className="row">
                                                            <div className="col-md-4">
                                                                 <div className="card bg-light">
                                                                      <div className="card-body text-center">
                                                                           <h4 className="text-primary">{stats.total}</h4>
                                                                           <small>Quizzes Taken</small>
                                                                      </div>
                                                                 </div>
                                                            </div>
                                                            <div className="col-md-4">
                                                                 <div className="card bg-light">
                                                                      <div className="card-body text-center">
                                                                           <h4 className="text-success">{stats.average}%</h4>
                                                                           <small>Average Score</small>
                                                                      </div>
                                                                 </div>
                                                            </div>
                                                            <div className="col-md-4">
                                                                 <div className="card bg-light">
                                                                      <div className="card-body text-center">
                                                                           <h4 className="text-warning">{stats.best}%</h4>
                                                                           <small>Best Score</small>
                                                                      </div>
                                                                 </div>
                                                            </div>
                                                       </div>
                                                  </div>
                                             </div>

                                             {user.quizScores && user.quizScores.length > 0 && (
                                                  <div className="mb-4">
                                                       <h5>📈 Recent Quiz Results</h5>
                                                       <div className="table-responsive">
                                                            <table className="table table-striped">
                                                                 <thead>
                                                                      <tr>
                                                                           <th>Date</th>
                                                                           <th>Score</th>
                                                                           <th>Percentage</th>
                                                                      </tr>
                                                                 </thead>
                                                                 <tbody>
                                                                      {user.quizScores.slice(-5).reverse().map((score, index) => (
                                                                           <tr key={index}>
                                                                                <td>{score.date}</td>
                                                                                <td>{score.score}/{score.total}</td>
                                                                                <td>
                                                                                     <span className={`badge ${score.percentage >= 70 ? 'bg-success' : score.percentage >= 50 ? 'bg-warning' : 'bg-danger'}`}>
                                                                                          {score.percentage}%
                                                                                     </span>
                                                                                </td>
                                                                           </tr>
                                                                      ))}
                                                                 </tbody>
                                                            </table>
                                                       </div>
                                                  </div>
                                             )}

                                             <button
                                                  className="btn btn-primary"
                                                  onClick={() => setIsEditing(true)}
                                             >
                                                  ✏️ Edit Profile
                                             </button>
                                        </div>
                                   ) : (
                                        <form onSubmit={handleSubmit}>
                                             {/* Profile Image Upload Section */}
                                             <div className="mb-4">
                                                  <label className="form-label fw-bold">Profile Photo</label>
                                                  <div className="d-flex align-items-center gap-3">
                                                       <div className="profile-image-preview">
                                                            {imagePreview ? (
                                                                 <img
                                                                      src={imagePreview}
                                                                      alt="Profile preview"
                                                                      className="rounded-circle"
                                                                      style={{
                                                                           width: '80px',
                                                                           height: '80px',
                                                                           objectFit: 'cover',
                                                                           border: '3px solid #0d6efd'
                                                                      }}
                                                                 />
                                                            ) : (
                                                                 <div className="bg-secondary text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                                                                      style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                                                                      {formData.name.charAt(0).toUpperCase()}
                                                                 </div>
                                                            )}
                                                       </div>
                                                       <div className="flex-grow-1">
                                                            <div className="mb-2">
                                                                 <label htmlFor="imageUploadEdit" className="btn btn-outline-primary btn-sm">
                                                                      📷 Choose Photo
                                                                      <input
                                                                           type="file"
                                                                           id="imageUploadEdit"
                                                                           accept="image/*"
                                                                           onChange={handleImageUpload}
                                                                           style={{ display: 'none' }}
                                                                      />
                                                                 </label>
                                                                 {imagePreview && (
                                                                      <button
                                                                           type="button"
                                                                           className="btn btn-outline-danger btn-sm ms-2"
                                                                           onClick={removeImage}
                                                                      >
                                                                           🗑️ Remove
                                                                      </button>
                                                                 )}
                                                            </div>
                                                            <small className="text-muted">
                                                                 Supported formats: JPG, PNG, GIF (Max 5MB)
                                                            </small>
                                                            {uploadingImage && (
                                                                 <div className="mt-2">
                                                                      <div className="spinner-border spinner-border-sm text-primary me-2" role="status"></div>
                                                                      <small className="text-primary">Uploading...</small>
                                                                 </div>
                                                            )}
                                                       </div>
                                                  </div>
                                             </div>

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
                                                  <label htmlFor="bio" className="form-label">Bio</label>
                                                  <textarea
                                                       className="form-control"
                                                       id="bio"
                                                       name="bio"
                                                       rows="4"
                                                       value={formData.bio}
                                                       onChange={handleChange}
                                                       placeholder="Tell us about yourself..."
                                                  />
                                             </div>

                                             <div className="d-flex gap-2">
                                                  <button type="submit" className="btn btn-success">
                                                       💾 Save Changes
                                                  </button>
                                                  <button
                                                       type="button"
                                                       className="btn btn-secondary"
                                                       onClick={() => setIsEditing(false)}
                                                  >
                                                       ❌ Cancel
                                                  </button>
                                             </div>
                                        </form>
                                   )}
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default Profile;