import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { usersAPI } from '../services/api';
import { loginStart, loginSuccess, loginFailure } from '../store';
import { LoginData } from '../types';
import '../styles/Auth.scss';

const validationSchema = Yup.object({
  email: Yup.string().email('כתובת אימייל לא תקינה').required('שדה חובה'),
  password: Yup.string().required('שדה חובה'),
});

const Login: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (values: LoginData, { setFieldError }: any) => {
    try {
      dispatch(loginStart());
      const response = await usersAPI.login(values);
      dispatch(loginSuccess(response.data));
      navigate('/home');
    } catch (error) {
      dispatch(loginFailure());
      setFieldError('password', 'אימייל או סיסמה שגויים');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>התחברות לSkillBoost</h1>
        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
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

              <button type="submit" disabled={isSubmitting} className="submit-btn">
                {isSubmitting ? 'מתחבר...' : 'התחבר'}
              </button>
            </Form>
          )}
        </Formik>

        <p className="auth-link">
          עדיין לא רשום? <Link to="/register">הירשם כאן</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;