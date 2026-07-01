import { useState } from 'react';
import confetti from 'canvas-confetti'; 
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', whatsapp: '', personalEmail: '', collegeEmail: '',
    collegeId: '', course: '', year: '', batch: '', section: '', gender: '', session: '', terms: false
  });
  
  const [status, setStatus] = useState({ loading: false, message: '', type: '' });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, message: '', type: '' });

    try {
      const res = await fetch('https://classhub-backend-tnlm.onrender.com/api/register', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        
        setStatus({ 
          loading: false, 
          message: 'Thank you! Your registration is successful. I will contact you shortly with early access details if you are selected.', 
          type: 'success' 
        });
        
        setFormData({ firstName: '', lastName: '', whatsapp: '', personalEmail: '', collegeEmail: '', collegeId: '', course: '', year: '', batch: '', section: '', gender: '', session: '', terms: false });
      } else {
        setStatus({ loading: false, message: 'Something went wrong. Please try again.', type: 'error' });
      }
    } catch { 
      setStatus({ loading: false, message: 'Server Error', type: 'error' }); 
    }
  };

  return (
    <div className="app-wrapper">
      <div className="form-container">
        <h2>Beta Tester Registration</h2>
        <p>Join the early access for our new ClassHub chat app.</p>
        
        {status.message && (
          <div className={`alert ${status.type}`} style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
            {status.message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Personal Details Section */}
          <div className="form-section">
            <h3 className="section-title">Personal Details</h3>
            <div className="form-group"><input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder=" " required /><label className="floating-label">First Name</label></div>
            <div className="form-group"><input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder=" " required /><label className="floating-label">Last Name</label></div>
            <div className="form-group"><input type="number" name="whatsapp" value={formData.whatsapp} onChange={handleChange} placeholder=" " required /><label className="floating-label">WhatsApp Number</label></div>
            <div className="form-group"><input type="email" name="personalEmail" value={formData.personalEmail} onChange={handleChange} placeholder=" " required /><label className="floating-label">Personal Email</label></div>
            <div className="form-group">
              <div className="radio-options">
                {['Male', 'Female', 'Other'].map(g => (
                  <label key={g}><input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={handleChange} required /> {g}</label>
                ))}
              </div>
            </div>
          </div>

          {/* Academic Details Section */}
          <div className="form-section">
            <h3 className="section-title">Academic Details</h3>
            <div className="form-group"><input type="email" name="collegeEmail" value={formData.collegeEmail} onChange={handleChange} placeholder=" " required /><label className="floating-label">College Email</label></div>
            <div className="form-group"><input type="text" name="collegeId" value={formData.collegeId} onChange={handleChange} placeholder=" " required /><label className="floating-label">College ID</label></div>
            
            <div className="form-group">
              <select name="course" value={formData.course} onChange={handleChange} required><option value="" disabled hidden></option><option value="BCA">BCA</option><option value="MCA">MCA</option><option value="BBA">BBA</option><option value="MBA">MBA</option><option value="B.scIT">B.Sc IT</option></select>
              <label className="floating-label">Course</label>
            </div>

            <div className="form-group">
              <select name="year" value={formData.year} onChange={handleChange} required><option value="" disabled hidden></option><option value="1st">1st Year</option><option value="2nd">2nd Year</option><option value="3rd">3rd Year</option></select>
              <label className="floating-label">Year</label>
            </div>

            <div className="form-group">
              <select name="batch" value={formData.batch} onChange={handleChange} required><option value="" disabled hidden></option><option value="1">Batch 1</option><option value="2">Batch 2</option></select>
              <label className="floating-label">Batch</label>
            </div>

            <div className="form-group">
              <select name="section" value={formData.section} onChange={handleChange} required><option value="" disabled hidden></option><option value="A">Section A</option><option value="B">Section B</option><option value="C">Section C</option></select>
              <label className="floating-label">Section</label>
            </div>

            <div className="form-group"><input type="text" name="session" value={formData.session} onChange={handleChange} placeholder=" " required /><label className="floating-label">Session (e.g. 2025-2028)</label></div>

            <div className="checkbox-group">
                <input type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} id="terms" required />
                <label htmlFor="terms">I am interested to join as a beta tester for ClassHub.</label>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={status.loading}>{status.loading ? 'Submitting...' : 'Register'}</button>
        </form>
      </div>
      <div className="footer">Made by <span>Sonu</span></div>
    </div>
  );
}
export default App;