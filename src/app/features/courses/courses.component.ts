import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService, Course } from '../../core/course.service';
import { FilterPipe } from '../../shared/pipes/filter.pipe';
import { SortByPipe } from '../../shared/pipes/sort.pipe';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, FilterPipe, SortByPipe],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  searchText = '';
  sortField = 'name';
  sortDir: 'asc' | 'desc' = 'asc';
  currentPage = 1;
  pageSize = 4;
  showForm = false;
  newName = '';
  newCategory = '';
  newDescription = '';
  formError = '';

  constructor(private courseService: CourseService) {}

  ngOnInit() {
    this.courseService.courses$.subscribe(data => this.courses = data);
    this.courseService.loadCourses();
  }

  get filteredCourses(): Course[] {
    if (!this.searchText) return this.courses;
    const q = this.searchText.toLowerCase();
    return this.courses.filter(c =>
      c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
    );
  }

  get pagedCourses(): Course[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredCourses.slice(start, start + this.pageSize);
  }

  get totalPages(): number { return Math.ceil(this.filteredCourses.length / this.pageSize); }
  get pages(): number[] { return Array.from({ length: this.totalPages }, (_, i) => i + 1); }

  goToPage(p: number) { if (p >= 1 && p <= this.totalPages) this.currentPage = p; }
  enroll(course: Course) { this.courseService.enroll(course.id); }

  toggleSort(field: string) {
    if (this.sortField === field) this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    else { this.sortField = field; this.sortDir = 'asc'; }
  }

  submitCourse() {
    this.formError = '';
    if (!this.newName.trim() || !this.newCategory.trim()) { this.formError = 'Name and category are required.'; return; }
    this.courseService.addCourse({ name: this.newName.trim(), category: this.newCategory.trim(), description: this.newDescription.trim() });
    this.newName = ''; this.newCategory = ''; this.newDescription = ''; this.showForm = false;
  }
}
