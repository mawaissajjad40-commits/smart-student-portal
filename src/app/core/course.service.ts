import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Course {
  id: number;
  name: string;
  progress: number;
  category: string;
  enrolled: boolean;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly STORAGE_KEY = 'sp_courses';

  private defaultCourses: Course[] = [
    { id: 1, name: 'Angular Basics', progress: 30, category: 'Frontend', enrolled: true, description: 'Learn Angular from scratch with components and modules.' },
    { id: 2, name: 'TypeScript Mastery', progress: 70, category: 'Language', enrolled: true, description: 'Master TypeScript types, interfaces and advanced features.' },
    { id: 3, name: 'Web Development', progress: 50, category: 'Full Stack', enrolled: true, description: 'End-to-end web development with HTML, CSS, and JS.' },
    { id: 4, name: 'React Fundamentals', progress: 0, category: 'Frontend', enrolled: false, description: 'Build UIs with React hooks and component architecture.' },
    { id: 5, name: 'Node.js Backend', progress: 0, category: 'Backend', enrolled: false, description: 'Build REST APIs with Node.js and Express.' },
    { id: 6, name: 'Database Design', progress: 0, category: 'Database', enrolled: false, description: 'SQL and NoSQL database design patterns.' },
    { id: 7, name: 'Vue.js Essentials', progress: 0, category: 'Frontend', enrolled: false, description: 'Progressive JavaScript framework for modern UIs.' },
    { id: 8, name: 'Python for Data', progress: 0, category: 'Data Science', enrolled: false, description: 'Data analysis and visualization with Python.' }
  ];

  private coursesSubject = new BehaviorSubject<Course[]>(this.loadFromStorage());
  courses$ = this.coursesSubject.asObservable();

  private loadFromStorage(): Course[] {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    return saved ? JSON.parse(saved) : this.defaultCourses;
  }

  private saveToStorage(courses: Course[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(courses));
  }

  loadCourses() {
    this.coursesSubject.next(this.loadFromStorage());
  }

  getCourses(): Course[] {
    return this.coursesSubject.getValue();
  }

  enroll(courseId: number) {
    const courses = this.coursesSubject.getValue().map(c =>
      c.id === courseId ? { ...c, enrolled: true } : c
    );
    this.coursesSubject.next(courses);
    this.saveToStorage(courses);
  }

  addCourse(course: Omit<Course, 'id' | 'progress' | 'enrolled'>) {
    const courses = this.coursesSubject.getValue();
    const newCourse: Course = {
      ...course,
      id: Date.now(),
      progress: 0,
      enrolled: false
    };
    const updated = [...courses, newCourse];
    this.coursesSubject.next(updated);
    this.saveToStorage(updated);
  }

  updateProgress(courseId: number, progress: number) {
    const courses = this.coursesSubject.getValue().map(c =>
      c.id === courseId ? { ...c, progress } : c
    );
    this.coursesSubject.next(courses);
    this.saveToStorage(courses);
  }
}
