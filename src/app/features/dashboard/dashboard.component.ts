import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService, Course } from '../../core/course.service';
import { AuthService } from '../../core/auth.service';
import { FilterPipe } from '../../shared/pipes/filter.pipe';
import { SortByPipe } from '../../shared/pipes/sort.pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, FilterPipe, SortByPipe],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  courses: Course[] = [];
  username = '';

  constructor(private courseService: CourseService, private authService: AuthService) {}

  ngOnInit() {
    this.courseService.courses$.subscribe(data => this.courses = data);
    this.courseService.loadCourses();
    const user = this.authService.getCurrentUser();
    this.username = user ? user.username : 'Student';
  }

  get enrolledCourses() { return this.courses.filter(c => c.enrolled); }
  get avgProgress(): number {
    const e = this.enrolledCourses;
    if (!e.length) return 0;
    return Math.round(e.reduce((s, c) => s + c.progress, 0) / e.length);
  }
  get completedCount(): number { return this.enrolledCourses.filter(c => c.progress === 100).length; }

  updateProgress(course: Course, value: string) {
    this.courseService.updateProgress(course.id, Number(value));
  }
}
