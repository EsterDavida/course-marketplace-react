import React, { useState, useEffect } from 'react';
import { externalCustomersAPI } from '../services/api';
import { User } from '../types';
import Navbar from '../components/Navbar';
import '../styles/Home.scss'; 

const ExternalCustomers: React.FC = () => {
  const [customers, setCustomers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        const data = await externalCustomersAPI.getAll();
        setCustomers(data);
      } catch (err) {
        setError('שגיאה בטעינת נתוני לקוחות מהשרת החיצוני');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  return (
    <div className="home-container">
      <Navbar />
      
      <div className="container" style={{ padding: '2rem' }}>
        <header className="home-header">
          <h1>לקוחות מהמערכת החיצונית</h1>
          <p>רשימת משתמשים המסונכרנת מ-JSONPlaceholder API</p>
        </header>

        {loading ? (
          <div className="loading" style={{ textAlign: 'center', marginTop: '3rem' }}>
            <h2>טוען נתונים מהשרת...</h2>
          </div>
        ) : error ? (
          <div className="error-message" style={{ color: 'red', textAlign: 'center' }}>
            {error}
          </div>
        ) : (
          <div className="courses-grid"> 
            {customers.map((customer) => (
              <div key={customer.id} className="course-card" style={{ height: 'auto' }}>
                <div className="course-image">
                  <img 
                    src={customer.avatar || `https://i.pravatar.cc/150?u=${customer.id}`} 
                    alt={customer.name} 
                    style={{ objectFit: 'cover', height: '200px' }}
                  />
                  <div className="course-level" style={{ background: '#3498db' }}>
                    {customer.role === 'student' ? 'לקוח חיצוני' : customer.role}
                  </div>
                </div>

                <div className="course-content">
                  <h3 className="course-title">{customer.name}</h3>
                  <p className="course-description" style={{ marginBottom: '1rem' }}>
                    {customer.bio}
                  </p>
                  
                  <div className="course-meta">
                    <span className="course-category">{customer.email}</span>
                  </div>

                  <div className="course-footer" style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                    <button 
                      className="view-course-btn" 
                      style={{ width: '100%' }}
                      onClick={() => alert(`יצירת קשר עם ${customer.name}`)}
                    >
                      שלח הודעה
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExternalCustomers;