import { Component, Input } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { CommonModule } from '@angular/common';
import { Iproduct } from '../../models/iproduct';
import { Icategory } from '../../models/icategory';

@Component({
  selector: 'app-products-section',
  imports: [ProductCard, CommonModule],
  templateUrl: './products-section.html',
  styleUrl: './products-section.css',
})
export class ProductsSection {
  products: Iproduct[];
  categories: Icategory[];
  @Input() selectedCategoryId: number | null = null;

  constructor() {
    this.categories = [
      { id: 1, name: 'Action Figure' },
      { id: 2, name: 'Kids Favorite' },
      { id: 3, name: 'Remote Control' },
    ];

    this.products = [
      {
        title: 'Mega Robot X',
        categoryId: 1,
        price: '$49.99',
        image:
          'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=1200&auto=format&fit=crop',
      },
      {
        title: 'Cute Dino',
        categoryId: 2,
        price: '$24.99',
        image:
          'https://images.unsplash.com/photo-1558060370-d644479cb6f7?q=80&w=1200&auto=format&fit=crop',
      },
      {
        title: 'Galaxy Racer',
        categoryId: 3,
        price: '$89.99',
        image:
          'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop',
      },
    ];
  }

  get filteredProducts(): Iproduct[] {
  if (!this.selectedCategoryId) {
    return this.products;
  }

  return this.products.filter(
    p => p.categoryId === this.selectedCategoryId
  );
}
}
