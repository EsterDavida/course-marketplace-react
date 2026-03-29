import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { coursesAPI } from '../services/api';
import { Course } from '../types';
import { RootState } from '../store';
import Navbar from '../components/Navbar';
import CourseCard from '../components/CourseCard';
import '../styles/Home.scss';

const Home: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  
  const { user } = useSelector((state: RootState) => state.auth);

  const loadCourses = async (reset = false) => {
    try {
      const currentPage = reset ? 1 : page;
      const response = await coursesAPI.getAll({
        search,
        category,
        page: currentPage,
      });
      
      if (reset) {
        setCourses(response.data);
        setPage(2);
      } else {
        setCourses(prev => [...prev, ...response.data]);
        setPage(prev => prev + 1);
      }
      
      setHasMore(response.data.length === 20);
    } catch (error) {
      console.error('Error loading courses:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    setPage(1);
    loadCourses(true);
  }, [search, category]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadCourses(true);
  };

  const categories = [
    'פיתוח',
    'עיצוב', 
    'שיווק דיגיטלי',
    'נתונים',
    'יזמות',
  ];

  return (
    <div className="home">
      <Navbar />
      
      <div className="home-content">
        <div className="hero-section">
          <h1>ברוך הבא ל-SkillBoost, {user?.name}!</h1>
          <p>למד מיומנויות חדשות עם פרויקטים מעשיים מהתעשייה</p>
        </div>

        <div className="search-section">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="חפש קורס..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="category-select"
            >
              <option value="">כל הקטגוריות</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <button type="submit" className="search-btn">חפש</button>
          </form>
        </div>

        <div className="courses-section">
          <h2>הקורסים שלנו</h2>
          
          {loading && courses.length === 0 ? (
            <div className="loading">טוען קורסים...</div>
          ) : (
            <>
              <div className="courses-grid">
                {courses.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
              
              {hasMore && (
                <button
                  onClick={() => loadCourses()}
                  disabled={loading}
                  className="load-more-btn"
                >
                  {loading ? 'טוען...' : 'טען עוד קורסים'}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;