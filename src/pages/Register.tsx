import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Link } from 'react-router-dom';
import { usersAPI } from '../services/api';
import { RegisterData } from '../types';
import '../styles/Auth.scss';

const validationSchema = Yup.object({
  name: Yup.string().min(2, 'שם חייב להכיל לפחות 2 תווים').required('שדה חובה'),
  email: Yup.string().email('כתובת אימייל לא תקינה').required('שדה חובה'),
  password: Yup.string()
    .min(8, 'סיסמה חייבת להכיל לפחות 8 תווים')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'סיסמה חייבת להכיל אות גדולה, קטנה ומספר')
    .required('שדה חובה'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'סיסמאות לא תואמות')
    .required('שדה חובה'),
  role: Yup.string().oneOf(['student', 'mentor']).required('שדה חובה'),
});

const Register: React.FC = () => {
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (values: RegisterData, { setFieldError }: any) => {
    try {
      await usersAPI.register(values);
      setSuccess(true);
    } catch (error: any) {
      if (error.response?.status === 409) {
        setFieldError('email', 'כתובת אימייל כבר קיימת במערכת');
      }
    }
  };

  if (success) {
    return (
      <div className="auth-container">
        <div className="auth-card success-card">
          <h1>הרשמה הושלמה בהצלחה! 🎉</h1>
          <p>ברוך הבא לSkillBoost! כעת תוכל להתחבר למערכת.</p>
          <Link to="/login" className="submit-btn">
            עבור להתחברות
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>הרשמה לSkillBoost</h1>
        <Formik
          initialValues={{
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            role: 'student' as 'student' | 'mentor',
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="form-group">
                <Field
                  type="text"
                  name="name"
                  placeholder="שם מלא"
                  className="form-input"
                />
                <ErrorMessage name="name" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <Field
                  type="email"
                  name="email"
                  placeholder="כתובת אימייל"
                  className="form-input"
                />
                <ErrorMessage name="email" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <Field
                  type="password"
                  name="password"
                  placeholder="סיסמה"
                  className="form-input"
                />
                <ErrorMessage name="password" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <Field
                  type="password"
                  name="confirmPassword"
                  placeholder="אימות סיסמה"
                  className="form-input"
                />
                <ErrorMessage name="confirmPassword" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <Field as="select" name="role" className="form-input">
                  <option value="student">תלמיד</option>
                  <option value="mentor">מנטור</option>
                </Field>
                <ErrorMessage name="role" component="div" className="error-message" />
              </div>

              <button type="submit" disabled={isSubmitting} className="submit-btn">
                {isSubmitting ? 'נרשם...' : 'הירשם'}
              </button>
            </Form>
          )}
        </Formik>

        <p className="auth-link">
          כבר רשום? <Link to="/login">התחבר כאן</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;