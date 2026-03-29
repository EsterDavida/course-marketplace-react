import React from 'react';
import { useSelector } from 'react-redux';
import { reviewsAPI } from '../services/api';
import { Review } from '../types';
import { RootState } from '../store';
import '../styles/ReviewCard.scss';

interface ReviewCardProps {
  review: Review;
  onDelete: (reviewId: number) => void;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review, onDelete }) => {
  const { user } = useSelector((state: RootState) => state.auth);

  const handleDelete = async () => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק את חוות הדעת?')) {
      try {
        await reviewsAPI.delete(review.id);
        onDelete(review.id);
      } catch (error) {
        console.error('Error deleting review:', error);
      }
    }
  };

  const renderStars = (rating: number) => {
    return '⭐'.repeat(rating);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('he-IL');
  };

  const canDelete = user?.id === review.userId;

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="review-rating">
          <span className="stars">{renderStars(review.rating)}</span>
          <span className="rating-number">({review.rating}/5)</span>
        </div>
        
        <div className="review-meta">
          <span className="review-date">{formatDate(review.createdAt)}</span>
          {canDelete && (
            <button onClick={handleDelete} className="delete-review-btn">
              🗑️
            </button>
          )}
        </div>
      </div>

      <div className="review-content">
        <p className="review-comment">{review.comment}</p>
      </div>

      <div className="review-details">
        <div className="detail-item">
          <span className="detail-label">איכות התוכן:</span>
          <span className="detail-value">{renderStars(review.contentQuality)}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">רלוונטיות הפרויקט:</span>
          <span className="detail-value">{renderStars(review.projectRelevance)}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">התאמת רמת הקושי:</span>
          <span className="detail-value">{renderStars(review.difficultyMatch)}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">איכות המשוב:</span>
          <span className="detail-value">{renderStars(review.mentorFeedback)}</span>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;