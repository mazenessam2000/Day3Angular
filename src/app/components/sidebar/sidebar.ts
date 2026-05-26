import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { Icategory } from '../../models/icategory';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  categories: Icategory[];
  @Output() categorySelected = new EventEmitter<number>();

  constructor() {
    this.categories = [
      { id: 1, name: 'Action Figures' },
      { id: 2, name: 'Educational' },
      { id: 3, name: 'Remote Control' },
      { id: 4, name: 'Board Games' },
      { id: 5, name: 'Outdoor Toys' },
      { id: 6, name: 'Building Blocks' },
    ];
  }
  selected = 1;

  selectCategory(categoryId: number): void {
    this.selected = this.categories.find(c => c.id === categoryId)?.id || 1;
    this.categorySelected.emit(this.selected);
  }
}
