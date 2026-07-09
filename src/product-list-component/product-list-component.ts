import { Component, ChangeDetectorRef } from '@angular/core';
import { productService } from '../app/product';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list-component',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list-component.html',
  styleUrl: './product-list-component.css',
})
export class ProductListComponent {
  products: any[] = [];

  constructor(
    private productService: productService,
    private cdr: ChangeDetectorRef // הזרקת שירות זיהוי שינויים
  ) {}

  // פונקציה שמופעלת בלחיצה על הכפתור
  loadCategory(categoryId: string) {
    if (!categoryId) return; 

    // איפוס המערך כדי שהמשתמש יראה שהדף מגיב ללחיצה
    this.products = [];
    
    this.productService.getProducts(categoryId).subscribe({
      next: (data: any) => {
        this.products = data;
        console.log(`מוצרים מקטגוריה ${categoryId}:`, data);
        
        // הפקודה הקריטית: מעדכנת את הדפדפן מיד כשהנתונים חוזרים
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('שגיאה בטעינת מוצרים:', err);
      }
    });
  }

  // עוזר דיאגנוסטיקה לניווט
  debugNavigate(p: any) {
    console.log('DEBUG navigate-to', { category_id: p?.category_id, product_id: p?.product_id });
  }
}