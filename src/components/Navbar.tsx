import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../store';
import { RootState } from '../store';
import '../styles/Navbar.scss';

const Navbar: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/home" className="navbar-logo">
          SkillBoost 🎓
        </Link>
        
        <div className="navbar-menu">
          <Link to="/home" className="navbar-item">
            הקורסים שלנו
          </Link>
          
          <Link to="/profile" className="navbar-item">
            הפרטים שלי
          </Link>
          
         {user?.role === 'admin' && (
            <>
              <Link to="/customers" className="navbar-item">
                ניהול לקוחות
              </Link>
              <Link to="/add-course" className="navbar-item">
                הוסף קורס
              </Link>
            </>
          )}
          <div className="navbar-user">
            <span>שלום, {user?.name}</span>
            <button onClick={handleLogout} className="logout-btn">
              התנתק
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;