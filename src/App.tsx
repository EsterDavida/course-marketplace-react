import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { store, RootState } from './store';

// ייבוא עמודים
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import CourseDetails from './pages/CourseDetails';
import Profile from './pages/Profile';
import AddCourse from './pages/AddCourse';
import ExternalCustomers from './pages/ExternalCustomers'; 
import './styles/App.scss';
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};


const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  return !isAuthenticated ? <>{children}</> : <Navigate to="/home" />;
};


const AppRoutes: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <Router>
      <Routes>
        {/* ניתוב ברירת מחדל */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* נתיבים ציבוריים */}
        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        
        <Route path="/register" element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        } />
        
        {/* נתיבים מוגנים למשתמשים מחוברים */}
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        
        <Route path="/course/:id" element={
          <ProtectedRoute>
            <CourseDetails />
          </ProtectedRoute>
        } />
        
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />

        {/* נתיבים למנהלים בלבד (Admin) */}
        <Route path="/add-course" element={
          user?.role === 'admin' ? (
            <ProtectedRoute><AddCourse /></ProtectedRoute>
          ) : (
            <Navigate to="/home" />
          )
        } />

        <Route path="/customers" element={
          user?.role === 'admin' ? (
            <ProtectedRoute><ExternalCustomers /></ProtectedRoute>
          ) : (
            <Navigate to="/home" />
          )
        } />

        {/* נתיב "תפיסת כל השאר" - מחזיר לבית אם הדף לא קיים */}
        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <div className="App">
        <AppRoutes />
      </div>
    </Provider>
  );
};

export default App;