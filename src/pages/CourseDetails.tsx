import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { coursesAPI, reviewsAPI } from '../services/api';
import { Course, Review } from '../types';
import { RootState } from '../store';
import Navbar from '../components/Navbar';
import ReviewForm from '../components/ReviewForm';
import ReviewCard from '../components/ReviewCard';
import '../styles/CourseDetails.scss';

const CourseDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    loadCourseData();
  }, [id]);

  const loadCourseData = async () => {
    if (!id) return;
    
    try {
      const [courseResponse, reviewsResponse] = await Promise.all([
        coursesAPI.getById(parseInt(id)),
        reviewsAPI.getByCourseId(parseInt(id)),
      ]);
      
      if (courseResponse.data) {
        setCourse(courseResponse.data);
      }
      setReviews(reviewsResponse.data);
    } catch (error) {
      console.error('Error loading course data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewAdded = (newReview: Review) => {
    setReviews(prev => [newReview, ...prev]);
    setShowReviewForm(false);
  };

  const handleReviewDeleted = (reviewId: number) => {
    setReviews(prev => prev.filter(review => review.id !== reviewId));
  };

  if (loading) {
    return (
      <div className="course-details">
        <Navbar />
        <div className="loading">טוען פרטי קורס...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="course-details">
        <Navbar />
        <div className="error">קורס לא נמצא</div>
      </div>
    );
  }

  return (
    <div className="course-details">
      <Navbar />
      
      <div className="course-details-content">
        <div className="course-header">
          <div className="course-image">
            <img src={course.image} alt={course.title} />
          </div>
          
          <div className="course-info">
            <h1>{course.title}</h1>
            <p className="course-description">{course.description}</p>
            
            <div className="course-meta">
              <span className="meta-item">📚 {course.category}</span>
              <span className="meta-item">⏱️ {course.duration} שעות</span>
              <span className="meta-item">📊 {course.level}</span>
              <span className="meta-item">⭐ {course.rating.toFixed(1)}</span>
              <span className="meta-item">👥 {course.studentsCount} תלמידים</span>
            </div>
            
            <div className="course-price">₪{course.price}</div>
          </div>
        </div>

        <div className="course-content-section">
          <h2>תיאור הפרויקט</h2>
          <p>{course.projectDescription}</p>
          
          {course.videoUrl && (
            <div className="course-video">
              <h3>סרטון הסבר</h3>
              <iframe
                src={course.videoUrl}
                title="Course Video"
                width="100%"
                height="400"
                frameBorder="0"
                allowFullScreen
              />
            </div>
          )}
        </div>

        <div className="reviews-section">
          <div className="reviews-header">
            <h2>חוות דעת ({reviews.length})</h2>
            
            {user?.role !== 'admin' && (
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="add-review-btn"
              >
                {showReviewForm ? 'ביטול' : 'הוסף חוות דעת'}
              </button>
            )}
          </div>

          {showReviewForm && (
            <ReviewForm
              courseId={course.id}
              onReviewAdded={handleReviewAdded}
              onCancel={() => setShowReviewForm(false)}
            />
          )}

          <div className="reviews-list">
            {reviews.length === 0 ? (
              <p className="no-reviews">עדיין אין חוות דעת לקורס זה</p>
            ) : (
              reviews.map(review => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  onDelete={handleReviewDeleted}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;