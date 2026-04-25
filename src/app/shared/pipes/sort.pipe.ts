import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'sortBy', standalone: true })
export class SortByPipe implements PipeTransform {
  transform(items: any[], field: string, direction: 'asc' | 'desc' = 'asc'): any[] {
    if (!items || !field) return items;
    return [...items].sort((a, b) => {
      const valA = a[field];
      const valB = b[field];
      if (typeof valA === 'string') {
        return direction === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return direction === 'asc' ? valA - valB : valB - valA;
    });
  }
}
