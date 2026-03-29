import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useSelector, useDispatch } from 'react-redux';
import { usersAPI } from '../services/api';
import { updateUser } from '../store';
import { RootState } from '../store';
import Navbar from '../components/Navbar';
import '../styles/Profile.scss';

const validationSchema = Yup.object({
  name: Yup.string().min(2, 'שם חייב להכיל לפחות 2 תווים').required('שדה חובה'),
  email: Yup.string().email('כתובת אימייל לא תקינה').required('שדה חובה'),
  bio: Yup.string().max(500, 'תיאור לא יכול להכיל יותר מ-500 תווים'),
});

const Profile: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (values: any) => {
    try {
      const response = await usersAPI.update(user!.id, values);
      dispatch(updateUser(response.data));
      setSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (!user) return null;

  return (
    <div className="profile">
      <Navbar />
      
      <div className="profile-content">
        <div className="profile-header">
          <div className="profile-avatar">
            <img src={user.avatar || 'https://via.placeholder.com/150'} alt={user.name} />
          </div>
          
          <div className="profile-info">
            <h1>{user.name}</h1>
            <p className="profile-role">
              {user.role === 'student' ? 'תלמיד' : 
               user.role === 'mentor' ? 'מנטור' : 'מנהל'}
            </p>
            <p className="profile-email">{user.email}</p>
          </div>
          
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="edit-profile-btn"
          >
            {isEditing ? 'ביטול' : 'עריכת פרטים'}
          </button>
        </div>

        {success && (
          <div className="success-message">
            הפרטים עודכנו בהצלחה! ✅
          </div>
        )}

        {isEditing ? (
          <div className="profile-form">
            <h2>עריכת פרטים אישיים</h2>
            
            <Formik
              initialValues={{
                name: user.name,
                email: user.email,
                bio: user.bio || '',
              }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form>
                  <div className="form-group">
                    <label>שם מלא</label>
                    <Field
                      type="text"
                      name="name"
                      className="form-input"
                    />
                    <ErrorMessage name="name" component="div" className="error-message" />
                  </div>

                  <div className="form-group">
                    <label>כתובת אימייל</label>
                    <Field
                      type="email"
                      name="email"
                      className="form-input"
                    />
                    <ErrorMessage name="email" component="div" className="error-message" />
                  </div>

                  <div className="form-group">
                    <label>תיאור אישי</label>
                    <Field
                      as="textarea"
                      name="bio"
                      placeholder="ספר על עצמך..."
                      className="form-textarea"
                      rows={4}
                    />
                    <ErrorMessage name="bio" component="div" className="error-message" />
                  </div>

                  <button type="submit" disabled={isSubmitting} className="submit-btn">
                    {isSubmitting ? 'שומר...' : 'שמור שינויים'}
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        ) : (
          <div className="profile-details">
            <h2>פרטים אישיים</h2>
            
            <div className="detail-item">
              <strong>שם מלא:</strong>
              <span>{user.name}</span>
            </div>
            
            <div className="detail-item">
              <strong>אימייל:</strong>
              <span>{user.email}</span>
            </div>
            
            <div className="detail-item">
              <strong>תפקיד:</strong>
              <span>
                {user.role === 'student' ? 'תלמיד' : 
                 user.role === 'mentor' ? 'מנטור' : 'מנהל'}
              </span>
            </div>
            
            {user.bio && (
              <div className="detail-item bio">
                <strong>תיאור אישי:</strong>
                <p>{user.bio}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;