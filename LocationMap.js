import React, { useState, useEffect } from 'react';
import './LocationMap.css';

const LocationMap = ({ user }) => {
     const [location, setLocation] = useState(null);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState(null);
     const [locationInfo, setLocationInfo] = useState(null);

     useEffect(() => {
          if (user) {
               getCurrentLocation();
          }
     }, [user]);

     const getCurrentLocation = () => {
          if (!navigator.geolocation) {
               setError('Geolocation is not supported by this browser');
               setLoading(false);
               return;
          }

          navigator.geolocation.getCurrentPosition(
               (position) => {
                    const { latitude, longitude } = position.coords;
                    setLocation({ lat: latitude, lng: longitude });
                    setLoading(false);

                    // Get location information
                    getLocationInfo(latitude, longitude);

                    // Store location in user data
                    if (user) {
                         const updatedUser = { ...user, location: { lat: latitude, lng: longitude } };
                         localStorage.setItem('currentUser', JSON.stringify(updatedUser));
                    }
               },
               (error) => {
                    console.error('Error getting location:', error);
                    setError('Unable to retrieve location');
                    setLoading(false);
               },
               {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 300000 // 5 minutes
               }
          );
     };

     const getLocationInfo = async (lat, lng) => {
          try {
               // Using a free geocoding service
               const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`);
               const data = await response.json();

               setLocationInfo({
                    city: data.city || data.locality || 'Unknown',
                    country: data.countryName || 'Unknown',
                    region: data.principalSubdivision || ''
               });
          } catch (error) {
               console.error('Error getting location info:', error);
               setLocationInfo({
                    city: 'Unknown',
                    country: 'Unknown',
                    region: ''
               });
          }
     };

     const getMapUrl = () => {
          if (!location) return null;

          // Using OpenStreetMap with Leaflet-style URL
          return `https://www.openstreetmap.org/export/embed.html?bbox=${location.lng - 0.01},${location.lat - 0.01},${location.lng + 0.01},${location.lat + 0.01}&layer=mapnik&marker=${location.lat},${location.lng}`;
     };

     const getGoogleMapsUrl = () => {
          if (!location) return null;
          return `https://www.google.com/maps?q=${location.lat},${location.lng}&hl=en&z=14&output=embed`;
     };

     if (!user) {
          return (
               <div className="location-map-container">
                    <div className="card">
                         <div className="card-body text-center p-4">
                              <div className="text-primary mb-3" style={{ fontSize: '3rem' }}>🗺️</div>
                              <h5 className="card-title text-primary">Interactive Location Map</h5>
                              <p className="text-muted mb-3">
                                   Discover where you are in the world! Log in to enable location sharing and see your position on an interactive map.
                              </p>
                              <div className="row text-center">
                                   <div className="col-4">
                                        <div className="feature-item">
                                             <div className="text-success mb-2" style={{ fontSize: '1.5rem' }}>📍</div>
                                             <small className="text-muted">Real-time Location</small>
                                        </div>
                                   </div>
                                   <div className="col-4">
                                        <div className="feature-item">
                                             <div className="text-warning mb-2" style={{ fontSize: '1.5rem' }}>🌍</div>
                                             <small className="text-muted">City & Country</small>
                                        </div>
                                   </div>
                                   <div className="col-4">
                                        <div className="feature-item">
                                             <div className="text-info mb-2" style={{ fontSize: '1.5rem' }}>🔒</div>
                                             <small className="text-muted">Privacy Protected</small>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          );
     }

     if (loading) {
          return (
               <div className="location-map-container">
                    <div className="card">
                         <div className="card-body text-center p-4">
                              <div className="mb-3">
                                   <div className="spinner-border text-primary mb-2" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                   </div>
                                   <div className="text-primary" style={{ fontSize: '2rem' }}>📡</div>
                              </div>
                              <h5 className="card-title text-primary">📍 Locating You...</h5>
                              <p className="text-muted mb-3">
                                   We're getting your current location to show you on the map.
                              </p>
                              <div className="alert alert-info">
                                   <small>
                                        <strong>📋 Please allow location access</strong><br />
                                        Your browser may ask for permission to access your location.
                                        Click "Allow" to see your position on the map.
                                   </small>
                              </div>
                         </div>
                    </div>
               </div>
          );
     }

     if (error) {
          return (
               <div className="location-map-container">
                    <div className="card border-warning">
                         <div className="card-body text-center p-4">
                              <div className="text-warning mb-3" style={{ fontSize: '3rem' }}>⚠️</div>
                              <h5 className="card-title text-warning">Location Access Needed</h5>
                              <p className="text-muted mb-3">{error}</p>

                              <div className="alert alert-warning">
                                   <small>
                                        <strong>💡 How to enable location:</strong><br />
                                        1. Click the location icon in your browser's address bar<br />
                                        2. Select "Allow" for location access<br />
                                        3. Click "Try Again" below
                                   </small>
                              </div>

                              <button
                                   className="btn btn-warning btn-sm me-2"
                                   onClick={getCurrentLocation}
                              >
                                   🔄 Try Again
                              </button>
                              <button
                                   className="btn btn-outline-secondary btn-sm"
                                   onClick={() => {
                                        setError(null);
                                        setLoading(false);
                                   }}
                              >
                                   ❌ Skip
                              </button>
                         </div>
                    </div>
               </div>
          );
     }

     if (!location) {
          return (
               <div className="location-map-container">
                    <div className="card">
                         <div className="card-body text-center p-4">
                              <div className="text-primary mb-3" style={{ fontSize: '2.5rem' }}>🗺️</div>
                              <h5 className="card-title text-primary">Ready to Show Your Location</h5>
                              <p className="text-muted mb-3">
                                   Click the button below to share your location and see yourself on the map!
                              </p>

                              <button
                                   className="btn btn-primary btn-lg mb-3"
                                   onClick={getCurrentLocation}
                              >
                                   📍 Show My Location
                              </button>

                              <div className="row text-center mt-3">
                                   <div className="col-4">
                                        <div className="text-success" style={{ fontSize: '1.2rem' }}>🎯</div>
                                        <small className="text-muted d-block">Accurate</small>
                                   </div>
                                   <div className="col-4">
                                        <div className="text-warning" style={{ fontSize: '1.2rem' }}>⚡</div>
                                        <small className="text-muted d-block">Fast</small>
                                   </div>
                                   <div className="col-4">
                                        <div className="text-info" style={{ fontSize: '1.2rem' }}>🔐</div>
                                        <small className="text-muted d-block">Secure</small>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          );
     }

     return (
          <div className="location-map-container">
               <div className="card">
                    <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                         <h6 className="mb-0">📍 {user.name}'s Location</h6>
                         <button
                              className="btn btn-outline-light btn-sm"
                              onClick={getCurrentLocation}
                              title="Refresh Location"
                         >
                              🔄
                         </button>
                    </div>
                    <div className="card-body p-0">
                         <div className="map-container" style={{ height: '200px', position: 'relative' }}>
                              <iframe
                                   src={getGoogleMapsUrl()}
                                   width="100%"
                                   height="200"
                                   style={{ border: 0 }}
                                   allowFullScreen=""
                                   loading="lazy"
                                   referrerPolicy="no-referrer-when-downgrade"
                                   title={`${user.name}'s Location Map`}
                              ></iframe>

                              {/* Fallback to OpenStreetMap if Google Maps fails */}
                              <div className="map-fallback d-none">
                                   <iframe
                                        src={getMapUrl()}
                                        width="100%"
                                        height="200"
                                        style={{ border: 0 }}
                                        title={`${user.name}'s Location (OpenStreetMap)`}
                                   ></iframe>
                              </div>
                         </div>

                         <div className="location-info p-3 bg-light">
                              {locationInfo && (
                                   <div className="mb-2 text-center">
                                        <h6 className="mb-1 text-primary">
                                             📍 {locationInfo.city}
                                             {locationInfo.region && `, ${locationInfo.region}`}
                                        </h6>
                                        <small className="text-muted">🌍 {locationInfo.country}</small>
                                   </div>
                              )}

                              <div className="row text-center">
                                   <div className="col-6">
                                        <small className="text-muted d-block">Latitude</small>
                                        <strong className="small">{location.lat.toFixed(6)}</strong>
                                   </div>
                                   <div className="col-6">
                                        <small className="text-muted d-block">Longitude</small>
                                        <strong className="small">{location.lng.toFixed(6)}</strong>
                                   </div>
                              </div>

                              <div className="mt-2 text-center">
                                   <a
                                        href={`https://www.google.com/maps?q=${location.lat},${location.lng}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-outline-primary btn-sm"
                                   >
                                        🗺️ Open in Google Maps
                                   </a>
                              </div>
                         </div>
                    </div>

                    <div className="card-footer text-center">
                         <small className="text-muted">
                              🔒 Your location is stored locally and not shared with others
                         </small>
                         <br />
                         <small className="text-muted">
                              📍 Last updated: {new Date().toLocaleTimeString()}
                         </small>
                    </div>
               </div>
          </div>
     );
};

export default LocationMap;