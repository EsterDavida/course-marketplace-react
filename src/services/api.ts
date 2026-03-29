import axios from 'axios';
import { User, Course, Review, LoginData, RegisterData } from '../types';

const API_BASE_URL = 'http://localhost:3001';


const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

let users: User[] = [
  { id: 1, name: 'מנהל המערכת', email: 'admin@skillboost.com', password: 'Admin123!', role: 'admin', avatar: 'https://via.placeholder.com/150', bio: 'מנהל ראשי' },
  { id: 2, name: 'יוסי כהן', email: 'yossi@example.com', password: 'Student123!', role: 'student', avatar: 'https://via.placeholder.com/150', bio: 'סטודנט נלהב' },
  { id: 3, name: 'שרה לוי', email: 'sara@example.com', password: 'Mentor123!', role: 'mentor', avatar: 'https://via.placeholder.com/150', bio: 'מנטורית מומחית' }
];

export const usersAPI = {
  getAll: () => Promise.resolve({ data: users }),
  getById: (id: number) => {
    const user = users.find(u => u.id === id);
    return Promise.resolve({ data: user });
  },
  login: (data: LoginData) => {
    return new Promise<{ data: User }>((resolve, reject) => {
      setTimeout(() => {
        const user = users.find(u => u.email === data.email && u.password === data.password);
        if (user) {
          resolve({ data: user });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 500);
    });
  },
  register: (data: RegisterData) => {
    return new Promise<{ data: User }>((resolve, reject) => {
      setTimeout(() => {
        const existingUser = users.find(u => u.email === data.email);
        if (existingUser) {
          reject(new Error('User already exists'));
          return;
        }
        
        const newUser: User = {
          id: Date.now(),
          name: data.name,
          email: data.email,
          password: data.password,
          role: data.role as 'student' | 'mentor',
          avatar: 'https://via.placeholder.com/150',
          bio: '',
        };
        
        users.push(newUser);
        resolve({ data: newUser });
      }, 500);
    });
  },
  update: (id: number, data: Partial<User>) => {
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...data };
      return Promise.resolve({ data: users[index] });
    }
    return Promise.reject(new Error('User not found'));
  },
};


export const externalCustomersAPI = {
  getAll: async (): Promise<User[]> => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      return response.data.map((item: any): User => ({
        id: item.id,
        name: item.name,
        email: item.email,
        password: 'external_user',
        role: 'student',
        avatar: `https://i.pravatar.cc/150?u=${item.id}`,
        bio: `עובד ב-${item.company.name}. מוטו: ${item.company.catchPhrase}`,
        skills: ['HTML', 'CSS', 'JS']
      }));
    } catch (error) {
      console.error('Error fetching external customers:', error);
      throw error;
    }
  }
};


const courses: Course[] = [
  {
    id: 1,
    title: 'React Hooks מתקדם',
    description: 'למד להשתמש ב-React Hooks בצורה מקצועית ויעילה',
    category: 'פיתוח',
    level: 'advanced',
    duration: 6,
    price: 299,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop',
    mentorId: 3,
    rating: 4.8,
    studentsCount: 156,
    projectDescription: 'בנה אפליקציית ניהול משימות מתקדמת עם React Hooks',
    videoUrl: 'https://www.youtube.com/embed/O6P86uwfdR0',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {

    id: 2,

    title: 'עיצוב UX/UI עם Figma',

    description: 'עקרונות עיצוב חוויית משתמש ויצירת ממשקים מושכים',

    category: 'עיצוב',

    level: 'beginner' as const,

    duration: 4,

    price: 199,

    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=200&fit=crop',

    mentorId: 3,

    rating: 4.6,

    studentsCount: 89,

    projectDescription: 'עצב אפליקציה מובילית מלאה מהרעיון עד לפרוטוטיפ אינטראקטיבי',

    videoUrl: 'https://www.youtube.com/embed/c9Wg6Cb_YlU',

    createdAt: '2024-01-10T14:30:00Z'

  },

  {

    id: 3,

    title: 'Python לאוטומציה',

    description: 'אוטומט משימות יומיומיות עם Python',

    category: 'פיתוח',

    level: 'intermediate' as const,

    duration: 5,

    price: 249,

    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=200&fit=crop',

    mentorId: 2,

    rating: 4.7,

    studentsCount: 203,

    projectDescription: 'בנה מערכת אוטומציה מלאה עם סקריפטים לעיבוד קבצים ואינטגרציה עם APIs',

    videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',

    createdAt: '2024-01-08T09:15:00Z'

  },

  {

    id: 4,

    title: 'שיווק דיגיטלי עם Google Ads',

    description: 'בנה קמפיינים מנצחים ב-Google Ads',

    category: 'שיווק דיגיטלי',

    level: 'beginner' as const,

    duration: 3,

    price: 179,

    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=200&fit=crop',

    mentorId: 3,

    rating: 4.5,

    studentsCount: 127,

    projectDescription: 'צור קמפיין Google Ads מלא עבור עסק אמיתי עם מחקר מילות מפתח ואופטימיזציה',

    videoUrl: 'https://www.youtube.com/embed/9No-FiEInLA',

    createdAt: '2024-01-05T16:45:00Z'

  },

  {

    id: 5,

    title: 'ניתוח נתונים עם Excel מתקדם',

    description: 'הפוך נתונים גולמיים לתובנות עסקיות',

    category: 'נתונים',

    level: 'intermediate' as const,

    duration: 4,

    price: 219,

    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop',

    mentorId: 2,

    rating: 4.4,

    studentsCount: 94,

    projectDescription: 'בנה דשבורד אינטראקטיבי מלא ב-Excel עם Pivot Tables ו-Power Query',

    videoUrl: 'https://www.youtube.com/embed/0fKg7e37bQE',

    createdAt: '2024-01-03T11:20:00Z'

  },

  {

    id: 6,

    title: 'Node.js ו-Express למתחילים',

    description: 'בנה שרתים מהירים ויעילים עם Node.js',

    category: 'פיתוח',

    level: 'beginner' as const,

    duration: 7,

    price: 329,

    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=200&fit=crop',

    mentorId: 2,

    rating: 4.9,

    studentsCount: 178,

    projectDescription: 'פתח REST API מלא עם מסד נתונים ואימות משתמשים',

    videoUrl: 'https://www.youtube.com/embed/TlB_eWDSMt4',

    createdAt: '2024-01-20T08:30:00Z'

  },

  {

    id: 7,

    title: 'עיצוב גרפי עם Adobe Photoshop',

    description: 'מאסטר כלי העיצוב הפופולרי ביותר',

    category: 'עיצוב',

    level: 'intermediate' as const,

    duration: 5,

    price: 259,

    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=200&fit=crop',

    mentorId: 3,

    rating: 4.3,

    studentsCount: 145,

    projectDescription: 'צור פוסטרים מקצועיים ולוגואים עבור מותגים אמיתיים',

    videoUrl: 'https://www.youtube.com/embed/IKPHxQTMz5A',

    createdAt: '2024-01-18T13:15:00Z'

  },

  {

    id: 8,

    title: 'קמפיינים ברשתות חברתיות',

    description: 'שיווק יעיל בפייסבוק, אינסטגרם וטיקטוק',

    category: 'שיווק דיגיטלי',

    level: 'intermediate' as const,

    duration: 4,

    price: 189,

    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=200&fit=crop',

    mentorId: 1,

    rating: 4.6,

    studentsCount: 234,

    projectDescription: 'הפעל קמפיין שיווקי מלא ברשתות החברתיות עם מדידת ROI',

    videoUrl: 'https://www.youtube.com/embed/1eITlxJBplU',

    createdAt: '2024-01-12T10:45:00Z'

  },

  {

    id: 9,

    title: 'SQL למתחילים',

    description: 'למד לנהל מסדי נתונים בצורה מקצועית',

    category: 'נתונים',

    level: 'beginner' as const,

    duration: 6,

    price: 279,

    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=200&fit=crop',

    mentorId: 2,

    rating: 4.7,

    studentsCount: 167,

    projectDescription: 'בנה מסד נתונים מלא לחנות אונליין עם שאילתות מורכבות',

    videoUrl: 'https://www.youtube.com/embed/HXV3zeQKqGY',

    createdAt: '2024-01-14T15:20:00Z'

  },

  {

    id: 10,

    title: 'יזמות דיגיטלית',

    description: 'הקם סטארטאפ מהרעיון ועד להשקה',

    category: 'יזמות',

    level: 'advanced' as const,

    duration: 8,

    price: 399,

    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop',

    mentorId: 1,

    rating: 4.8,

    studentsCount: 89,

    projectDescription: 'פתח תוכנית עסקית מלאה והשק MVP של הסטארטאפ שלך',

    videoUrl: 'https://www.youtube.com/embed/bErdgUHbRNs',

    createdAt: '2024-01-22T09:00:00Z'

  },

  {

    id: 11,

    title: 'Flutter לפיתוח אפליקציות',

    description: 'פתח אפליקציות מובייל לאנדרואיד ו-iOS',

    category: 'פיתוח',

    level: 'intermediate' as const,

    duration: 9,

    price: 349,

    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop',

    mentorId: 2,

    rating: 4.5,

    studentsCount: 112,

    projectDescription: 'בנה אפליקציית מובייל מלאה עם חיבור לשרת ופיצ\'רים מתקדמים',

    videoUrl: 'https://www.youtube.com/embed/x7X9w_GIm1s',

    createdAt: '2024-01-25T11:30:00Z'

  },

  {

    id: 12,

    title: 'Power BI לדוחות עסקיים',

    description: 'צור דשבורדים אינטראקטיביים מרהיבים',

    category: 'נתונים',

    level: 'advanced' as const,

    duration: 5,

    price: 289,

    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop',

    mentorId: 2,

    rating: 4.6,

    studentsCount: 78,

    projectDescription: 'בנה דשבורד עסקי מלא עם נתונים אמיתיים וויזואליזציות מתקדמות',

    videoUrl: 'https://www.youtube.com/embed/g7T23Xzys-A',

    createdAt: '2024-01-28T14:15:00Z'

  }

];


export const coursesAPI = {
  getAll: (params?: { search?: string; category?: string; level?: string; page?: number }) => {
    let filteredCourses = [...courses];
    
    if (params?.search) {
      const searchTerm = params.search.toLowerCase();
      filteredCourses = filteredCourses.filter(course => 
        course.title.toLowerCase().includes(searchTerm) ||
        course.description.toLowerCase().includes(searchTerm)
      );
    }
    
    if (params?.category) {
      filteredCourses = filteredCourses.filter(course => course.category === params.category);
    }
    
    return Promise.resolve({ data: filteredCourses });
  },
  getById: (id: number) => {
    const course = courses.find(c => c.id === id);
    return course ? Promise.resolve({ data: course }) : Promise.reject(new Error('Course not found'));
  },
  create: (data: Omit<Course, 'id'>) => Promise.resolve({ data: { ...data, id: Date.now() } as Course }),
  update: (id: number, data: Partial<Course>) => Promise.resolve({ data: { ...data, id } as Course }),
  delete: (id: number) => Promise.resolve({}),
};

// --- ניהול ביקורות ---
export const reviewsAPI = {
  getByCourseId: (courseId: number) => {
    const reviews: Review[] = [
      {
        id: 1,
        courseId: 1,
        userId: 2,
        rating: 5,
        comment: 'קורס מעולה! למדתי המון על React Hooks',
        contentQuality: 5,
        projectRelevance: 5,
        difficultyMatch: 4,
        mentorFeedback: 5,
        createdAt: '2024-01-20T15:30:00Z'
      }
    ];
    const courseReviews = reviews.filter(r => r.courseId === courseId);
    return Promise.resolve({ data: courseReviews });
  },
  create: (data: Omit<Review, 'id'>) => Promise.resolve({ data: { ...data, id: Date.now() } as Review }),
  delete: (id: number) => Promise.resolve({}),
};