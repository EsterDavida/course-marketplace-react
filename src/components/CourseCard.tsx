import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Course } from '../types';
import { RootState } from '../store';
import { coursesAPI } from '../services/api';
import '../styles/CourseCard.scss';

interface CourseCardProps {
  course: Course;
  onDelete?: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onDelete }) => {
  const { user } = useSelector((state: RootState) => state.auth);

  const handleDelete = async () => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק את הקורס?')) {
      try {
        await coursesAPI.delete(course.id);
        onDelete?.();
      } catch (error) {
        console.error('Error deleting course:', error);
      }
    }
  };

  const getLevelText = (level: string) => {
    switch (level) {
      case 'beginner': return 'מתחיל';
      case 'intermediate': return 'בינוני';
      case 'advanced': return 'מתקדם';
      default: return level;
    }
  };

  return (
    <div className="course-card">
      <div className="course-image">
        <img src={course.image} alt={course.title} />
        <div className="course-level">{getLevelText(course.level)}</div>
      </div>
      
      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-description">{course.description}</p>
        
        <div className="course-meta">
          <span className="course-category">{course.category}</span>
          <span className="course-duration">{course.duration} שעות</span>
        </div>
        
        <div className="course-stats">
          <div className="course-rating">
            ⭐ {course.rating.toFixed(1)}
          </div>
          <div className="course-students">
            👥 {course.studentsCount} תלמידים
          </div>
        </div>
        
        <div className="course-footer">
          <div className="course-price">₪{course.price}</div>
          
          <div className="course-actions">
            <Link to={`/course/${course.id}`} className="view-course-btn">
              צפה בקורס
            </Link>
            
            {user?.role === 'admin' && (
              <button onClick={handleDelete} className="delete-course-btn">
              מחק קורס
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;