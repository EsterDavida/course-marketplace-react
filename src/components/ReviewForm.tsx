import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import { reviewsAPI } from '../services/api';
import { Review } from '../types';
import { RootState } from '../store';
import '../styles/ReviewForm.scss';

interface ReviewFormProps {
  courseId: number;
  onReviewAdded: (review: Review) => void;
  onCancel: () => void;
}

const validationSchema = Yup.object({
  rating: Yup.number().min(1, 'דירוג חובה').max(5).required('שדה חובה'),
  comment: Yup.string().min(10, 'חוות דעת חייבת להכיל לפחות 10 תווים').required('שדה חובה'),
  contentQuality: Yup.number().min(1).max(5).required('שדה חובה'),
  projectRelevance: Yup.number().min(1).max(5).required('שדה חובה'),
  difficultyMatch: Yup.number().min(1).max(5).required('שדה חובה'),
  mentorFeedback: Yup.number().min(1).max(5).required('שדה חובה'),
});

const ReviewForm: React.FC<ReviewFormProps> = ({ courseId, onReviewAdded, onCancel }) => {
  const { user } = useSelector((state: RootState) => state.auth);

  const handleSubmit = async (values: any) => {
    try {
      const reviewData = {
        ...values,
        courseId,
        userId: user!.id,
        createdAt: new Date().toISOString(),
      };
      
      const response = await reviewsAPI.create(reviewData);
      onReviewAdded(response.data);
    } catch (error) {
      console.error('Error adding review:', error);
    }
  };

  return (
    <div className="review-form">
      <h3>הוסף חוות דעת</h3>
      
      <Formik
        initialValues={{
          rating: 5,
          comment: '',
          contentQuality: 5,
          projectRelevance: 5,
          difficultyMatch: 5,
          mentorFeedback: 5,
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="form-group">
              <label>דירוג כללי</label>
              <Field as="select" name="rating" className="form-input">
                <option value={5}>⭐⭐⭐⭐⭐ מעולה</option>
                <option value={4}>⭐⭐⭐⭐ טוב מאוד</option>
                <option value={3}>⭐⭐⭐ טוב</option>
                <option value={2}>⭐⭐ בסדר</option>
                <option value={1}>⭐ לא טוב</option>
              </Field>
              <ErrorMessage name="rating" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label>חוות דעת</label>
              <Field
                as="textarea"
                name="comment"
                placeholder="שתף את החוויה שלך מהקורס..."
                className="form-textarea"
                rows={4}
              />
              <ErrorMessage name="comment" component="div" className="error-message" />
            </div>

            <div className="rating-grid">
              <div className="form-group">
                <label>איכות התוכן</label>
                <Field as="select" name="contentQuality" className="form-input">
                  <option value={5}>מעולה</option>
                  <option value={4}>טוב מאוד</option>
                  <option value={3}>טוב</option>
                  <option value={2}>בסדר</option>
                  <option value={1}>לא טוב</option>
                </Field>
              </div>

              <div className="form-group">
                <label>רלוונטיות הפרויקט</label>
                <Field as="select" name="projectRelevance" className="form-input">
                  <option value={5}>מעולה</option>
                  <option value={4}>טוב מאוד</option>
                  <option value={3}>טוב</option>
                  <option value={2}>בסדר</option>
                  <option value={1}>לא טוב</option>
                </Field>
              </div>

              <div className="form-group">
                <label>התאמת רמת הקושי</label>
                <Field as="select" name="difficultyMatch" className="form-input">
                  <option value={5}>מעולה</option>
                  <option value={4}>טוב מאוד</option>
                  <option value={3}>טוב</option>
                  <option value={2}>בסדר</option>
                  <option value={1}>לא טוב</option>
                </Field>
              </div>

              <div className="form-group">
                <label>איכות המשוב מהמנטור</label>
                <Field as="select" name="mentorFeedback" className="form-input">
                  <option value={5}>מעולה</option>
                  <option value={4}>טוב מאוד</option>
                  <option value={3}>טוב</option>
                  <option value={2}>בסדר</option>
                  <option value={1}>לא טוב</option>
                </Field>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" disabled={isSubmitting} className="submit-btn">
                {isSubmitting ? 'שולח...' : 'שלח חוות דעת'}
              </button>
              <button type="button" onClick={onCancel} className="cancel-btn">
                ביטול
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ReviewForm;