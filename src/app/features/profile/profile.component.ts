import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth.service';
import { CourseService, Course } from '../../core/course.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  username = '';
  loginTime = '';
  enrolledCourses: Course[] = [];

  constructor(private authService: AuthService, private courseService: CourseService) {}

  ngOnInit() {
    const user = this.authService.getCurrentUser();
    this.username = user?.username || 'Student';
    this.loginTime = user?.loginTime ? new Date(user.loginTime).toLocaleString() : 'N/A';
    this.courseService.courses$.subscribe(courses => {
      this.enrolledCourses = courses.filter(c => c.enrolled);
    });
    this.courseService.loadCourses();
  }

  get avgProgress(): number {
    if (!this.enrolledCourses.length) return 0;
    return Math.round(this.enrolledCourses.reduce((s, c) => s + c.progress, 0) / this.enrolledCourses.length);
  }
}
