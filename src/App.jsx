import React, { useState, useEffect } from 'react';

// --- SVG Icons (Self-contained components) ---
const HandGestureIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-info">
    <path d="M8 17.3a4.1 4.1 0 0 1-4-4 .5.5 0 0 0-1 0 5.1 5.1 0 0 0 5 5 .5.5 0 0 0 0-1Z"/>
    <path d="M12.5 21a5.1 5.1 0 0 0 5-5 .5.5 0 0 0-1 0 4.1 4.1 0 0 1-4 4 .5.5 0 0 0 0 1Z"/>
    <path d="M18 17.3a4.1 4.1 0 0 1-4-4 .5.5 0 0 0-1 0 5.1 5.1 0 0 0 5 5 .5.5 0 0 0 0-1Z"/>
    <path d="M2 14.3a8.1 8.1 0 0 1 8-8 .5.5 0 0 0 0-1 9.1 9.1 0 0 0-9 9 .5.5 0 0 0 1 0Z"/>
    <path d="m13.5 6-4 4.5"/>
    <path d="M22 14.3a8.1 8.1 0 0 1-8-8 .5.5 0 0 0 0-1 9.1 9.1 0 0 0-9 9 .5.5 0 0 0 1 0Z"/>
  </svg>
);
const DevicesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-info">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line>
    </svg>
);
const FilesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-info">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>
    </svg>
);

const App = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const downloadExe = () => {
    // IMPORTANT: Replace this placeholder with the actual path to your EXE file.
    const exeUrl = '#'; 
    if (exeUrl === '#') {
      alert("Download link is not configured yet. Please replace the '#' in the downloadExe function.");
      return;
    }
    const link = document.createElement('a');
    link.href = exeUrl;
    link.setAttribute('download', 'SnapShare.exe');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  // A simple observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  }, []);

  return (
    <div className="bg-dark text-white font-sans">
      {/* --- CSS for Animations --- */}
      <style>{`
        body {
          background-color: #0B1120; /* Dark background */
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-4000 {
          animation-delay: -4s;
        }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
        
        .fade-in {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .fade-in-visible {
          opacity: 1;
          transform: translateY(0);
        }
        
        .hero-section {
          background: linear-gradient(to bottom right, #0B1120, #171923, #2d3748);
        }

        .btn-glow {
          box-shadow: 0 0 15px rgba(0, 191, 255, 0.4), 0 0 20px rgba(0, 191, 255, 0.3);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 15px rgba(0, 191, 255, 0.4); }
          70% { box-shadow: 0 0 25px rgba(0, 191, 255, 0.8); }
          100% { box-shadow: 0 0 15px rgba(0, 191, 255, 0.4); }
        }
        
        .text-info {
           color: #0dcaf0 !important;
        }
      `}</style>

      {/* --- Header --- */}
      <header className={`navbar navbar-expand-lg navbar-dark fixed-top transition-all duration-300 ${scrolled ? 'bg-dark shadow-lg' : 'bg-transparent'}`}>
        <div className="container">
          <a className="navbar-brand fs-4 fw-bold" href="#">SnapShare</a>
          <button onClick={downloadExe} className="btn btn-info text-dark fw-bold">Download</button>
        </div>
      </header>

      <main>
        {/* --- Hero Section --- */}
        <section className="min-vh-100 d-flex align-items-center justify-content-center text-center position-relative overflow-hidden hero-section">
          <div className="position-absolute top-0 start-0 w-25 h-25 bg-info rounded-circle opacity-10 animate-blob" style={{filter: 'blur(50px)', mixBlendMode: 'screen'}}></div>
          <div className="position-absolute bottom-0 end-0 w-25 h-25 bg-primary rounded-circle opacity-10 animate-blob animation-delay-4000" style={{filter: 'blur(50px)', mixBlendMode: 'screen'}}></div>
          
          <div className="z-1 animate-fade-in-up px-3">
            <h1 className="display-3 fw-bold">SnapShare</h1>
            <p className="lead text-white-50 mx-auto" style={{maxWidth: '600px'}}>
              Share across devices with a gesture of your hand. The magic of seamless copy & paste is here.
            </p>
            <button onClick={downloadExe} className="btn btn-primary btn-lg mt-5 px-5 py-3 rounded-pill fw-bold btn-glow">
              Download for Windows
            </button>
          </div>
        </section>

        {/* --- How It Works Section --- */}
        <section className="py-5" style={{backgroundColor: 'rgba(45, 55, 72, 0.5)'}}>
          <div className="container text-center py-5">
            <h2 className="display-5 fw-bold fade-in">See The Magic</h2>
            <p className="lead text-white-50 mb-5 mx-auto fade-in" style={{maxWidth: '600px'}}>
              No clicks, no menus. Just a simple gesture to bridge your devices.
            </p>
          </div>
        </section>

        {/* --- Features Section --- */}
        <section className="py-5">
          <div className="container py-5">
            <div className="text-center mb-5">
              <h2 className="display-5 fw-bold fade-in">Powerful Simplicity</h2>
              <p className="lead text-white-50 mx-auto fade-in" style={{maxWidth: '600px'}}>Everything you need for seamless local sharing.</p>
            </div>
            <div className="row g-4">
              <div className="col-md-4 fade-in">
                <div className="card h-100 text-center bg-dark border-secondary p-4">
                  <div className="mb-3"><HandGestureIcon /></div>
                  <div className="card-body">
                    <h5 className="card-title fw-bold fs-4">Gesture Control</h5>
                    <p className="card-text text-white-50">Initiate copy and paste actions with intuitive hand gestures. It feels like magic.</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 fade-in">
                <div className="card h-100 text-center bg-dark border-secondary p-4">
                  <div className="mb-3"><DevicesIcon /></div>
                  <div className="card-body">
                    <h5 className="card-title fw-bold fs-4">Local Network Sync</h5>
                    <p className="card-text text-white-50">No internet required. SnapShare works securely over your local Wi-Fi or hotspot.</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 fade-in">
                <div className="card h-100 text-center bg-dark border-secondary p-4">
                  <div className="mb-3"><FilesIcon /></div>
                  <div className="card-body">
                    <h5 className="card-title fw-bold fs-4">Multi-File Support</h5>
                    <p className="card-text text-white-50">Transfer text, images, and even multiple files or folders between your devices effortlessly.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="py-4" style={{backgroundColor: 'rgba(45, 55, 72, 0.5)'}}>
        <div className="container text-center text-white-50">
          <p>&copy; {new Date().getFullYear()} SnapShare. A Project by Harshit Jain.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;

