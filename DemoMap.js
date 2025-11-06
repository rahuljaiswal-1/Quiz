import React from 'react';

const DemoMap = () => {
     return (
          <div className="demo-map-container">
               <div className="card">
                    <div className="card-header bg-success text-white">
                         <h6 className="mb-0">🗺️ Demo: Location Map Preview</h6>
                    </div>
                    <div className="card-body p-0">
                         <div style={{ height: '200px', background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)', position: 'relative', overflow: 'hidden' }}>
                              {/* Demo Map Background */}
                              <div style={{
                                   position: 'absolute',
                                   top: 0,
                                   left: 0,
                                   right: 0,
                                   bottom: 0,
                                   backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3Cpattern id='grid' width='10' height='10' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 10 0 L 0 0 0 10' fill='none' stroke='rgba(255,255,255,0.1)' stroke-width='0.5'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23grid)'/%3E%3C/svg%3E")`,
                                   opacity: 0.3
                              }}></div>

                              {/* Demo Location Marker */}
                              <div style={{
                                   position: 'absolute',
                                   top: '50%',
                                   left: '50%',
                                   transform: 'translate(-50%, -50%)',
                                   fontSize: '2rem',
                                   animation: 'bounce 2s infinite'
                              }}>
                                   📍
                              </div>

                              {/* Demo City Labels */}
                              <div style={{ position: 'absolute', top: '20px', left: '20px', color: 'white', fontSize: '0.8rem' }}>
                                   🏙️ Your City
                              </div>
                              <div style={{ position: 'absolute', bottom: '20px', right: '20px', color: 'white', fontSize: '0.8rem' }}>
                                   🌍 Your Country
                              </div>
                         </div>

                         <div className="p-3 bg-light">
                              <div className="row text-center">
                                   <div className="col-6">
                                        <small className="text-muted d-block">Latitude</small>
                                        <strong className="small text-primary">XX.XXXXXX</strong>
                                   </div>
                                   <div className="col-6">
                                        <small className="text-muted d-block">Longitude</small>
                                        <strong className="small text-primary">XX.XXXXXX</strong>
                                   </div>
                              </div>
                              <div className="text-center mt-2">
                                   <small className="text-success">
                                        ✅ This is how your location will appear when you enable location sharing
                                   </small>
                              </div>
                         </div>
                    </div>
               </div>

               <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translate(-50%, -50%) translateY(0);
          }
          40% {
            transform: translate(-50%, -50%) translateY(-10px);
          }
          60% {
            transform: translate(-50%, -50%) translateY(-5px);
          }
        }
      `}</style>
          </div>
     );
};

export default DemoMap;