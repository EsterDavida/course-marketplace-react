import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { coursesAPI } from '../services/api';
import Navbar from '../components/Navbar';
import '../styles/AddCourse.scss';

const validationSchema = Yup.object({
  title: Yup.string().min(5, 'כותרת חייבת להכיל לפחות 5 תווים').required('שדה חובה'),
  description: Yup.string().min(20, 'תיאור חייב להכיל לפחות 20 תווים').required('שדה חובה'),
  category: Yup.string().required('שדה חובה'),
  level: Yup.string().oneOf(['beginner', 'intermediate', 'advanced']).required('שדה חובה'),
  duration: Yup.number().min(1, 'משך הקורס חייב להיות לפחות שעה אחת').required('שדה חובה'),
  price: Yup.number().min(0, 'מחיר לא יכול להיות שלילי').required('שדה חובה'),
  image: Yup.string().url('כתובת תמונה לא תקינה').required('שדה חובה'),
  projectDescription: Yup.string().min(50, 'תיאור הפרויקט חייב להכיל לפחות 50 תווים').required('שדה חובה'),
  videoUrl: Yup.string().url('כתובת וידאו לא תקינה'),
});

const AddCourse: React.FC = () => {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (values: any) => {
    try {
      const courseData = {
        ...values,
        mentorId: 1, 
        rating: 0,
        studentsCount: 0,
        createdAt: new Date().toISOString(),
      };
      
      await coursesAPI.create(courseData);
      setSuccess(true);
      
     
      setTimeout(() => {
        navigate('/home');
      }, 2000);
    } catch (error) {
      console.error('Error creating course:', error);
    }
  };

  const categories = [
    'פיתוח',
    'עיצוב',
    'שיווק דיגיטלי',
    'נתונים',
    'יזמות',
  ];

  if (success) {
    return (
      <div className="add-course">
        <Navbar />
        <div className="success-container">
          <div className="success-card">
            <h1>הקורס נוסף בהצלחה! 🎉</h1>
            <p>הקורס החדש זמין כעת לתלמידים</p>
            <div className="loading-spinner">מעביר לעמוד הבית...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="add-course">
      <Navbar />
      
      <div className="add-course-content">
        <div className="add-course-header">
          <h1>הוספת קורס חדש</h1>
          <p>צור קורס חדש עם פרויקט מעשי לתלמידים</p>
        </div>

        <div className="add-course-form">
          <Formik
            initialValues={{
              title: '',
              description: '',
              category: '',
              level: 'beginner',
              duration: '',
              price: '',
              image: '',
              projectDescription: '',
              videoUrl: '',
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form>
                <div className="form-row">
                  <div className="form-group">
                    <label>כותרת הקורס *</label>
                    <Field
                      type="text"
                      name="title"
                      placeholder="לדוגמה: React Hooks מתקדם"
                      className="form-input"
                    />
                    <ErrorMessage name="title" component="div" className="error-message" />
                  </div>

                  <div className="form-group">
                    <label>קטגוריה *</label>
                    <Field as="select" name="category" className="form-input">
                      <option value="">בחר קטגוריה</option>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </Field>
                    <ErrorMessage name="category" component="div" className="error-message" />
                  </div>
                </div>

                <div className="form-group">
                  <label>תיאור הקורס *</label>
                  <Field
                    as="textarea"
                    name="description"
                    placeholder="תיאור קצר של הקורס ומה התלמידים ילמדו..."
                    className="form-textarea"
                    rows={3}
                  />
                  <ErrorMessage name="description" component="div" className="error-message" />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>רמת קושי *</label>
                    <Field as="select" name="level" className="form-input">
                      <option value="beginner">מתחיל</option>
                      <option value="intermediate">בינוני</option>
                      <option value="advanced">מתקדם</option>
                    </Field>
                    <ErrorMessage name="level" component="div" className="error-message" />
                  </div>

                  <div className="form-group">
                    <label>משך הקורס (שעות) *</label>
                    <Field
                      type="number"
                      name="duration"
                      placeholder="4"
                      className="form-input"
                    />
                    <ErrorMessage name="duration" component="div" className="error-message" />
                  </div>

                  <div className="form-group">
                    <label>מחיר (₪) *</label>
                    <Field
                      type="number"
                      name="price"
                      placeholder="299"
                      className="form-input"
                    />
                    <ErrorMessage name="price" component="div" className="error-message" />
                  </div>
                </div>

                <div className="form-group">
                  <label>כתובת תמונה *</label>
                  <Field
                    type="url"
                    name="image"
                    placeholder="https://example.com/image.jpg"
                    className="form-input"
                  />
                  <ErrorMessage name="image" component="div" className="error-message" />
                </div>

                <div className="form-group">
                  <label>תיאור הפרויקט המעשי *</label>
                  <Field
                    as="textarea"
                    name="projectDescription"
                    placeholder="תאר את הפרויקט המעשי שהתלמידים יבנו במהלך הקורס..."
                    className="form-textarea"
                    rows={4}
                  />
                  <ErrorMessage name="projectDescription" component="div" className="error-message" />
                </div>

                <div className="form-group">
                  <label>כתובת וידאו הסבר (אופציונלי)</label>
                  <Field
                    type="url"
                    name="videoUrl"
                    placeholder="https://www.youtube.com/embed/..."
                    className="form-input"
                  />
                  <ErrorMessage name="videoUrl" component="div" className="error-message" />
                </div>

                <div className="form-actions">
                  <button type="submit" disabled={isSubmitting} className="submit-btn">
                    {isSubmitting ? 'יוצר קורס...' : 'צור קורס'}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => navigate('/home')}
                    className="cancel-btn"
                  >
                    ביטול
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default AddCourse;