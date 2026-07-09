import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { productService } from '../app/product';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div style="text-align: center; padding: 20px; font-family: Arial, sans-serif;">
      @if (product) {
        <div style="border: 1px solid #ccc; border-radius: 8px; display: inline-block; padding: 20px; background-color: #f9f9f9;">
          <h2 style="color: #333;">פרטי מוצר מלאים</h2>
          <hr>
          <p><strong>מזהה מוצר:</strong> {{ product.product_id }}</p>
          <p><strong>קוד קטגוריה:</strong> {{ product.category_id }}</p>
          
          <div style="margin-top: 20px;">
            <button routerLink="/" style="padding: 10px 20px; cursor: pointer; background-color: #007bff; color: white; border: none; border-radius: 4px;">
              חזרה לרשימה
            </button>
          </div>
        </div>
      } @else {
        <div style="margin-top: 50px;">
          <p>מחפש את פרטי המוצר במערכת...</p>
          <div class="loader"></div>
        </div>
      }
    </div>
  `,
  styles: [`
    .loader {
      border: 4px solid #f3f3f3;
      border-top: 4px solid #3498db;
      border-radius: 50%;
      width: 30px;
      height: 30px;
      animation: spin 2s linear infinite;
      margin: 10px auto;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `]
})
export class ProductDetail implements OnInit {
  product: any = null;

  constructor(
    private route: ActivatedRoute, 
    private productService:   productService,
    private cdr: ChangeDetectorRef // מוודא שהתצוגה תתעדכן
  ) {}
  ngOnInit() {
    // שליפת הפרמטרים מהנתיב
    const catId = this.route.snapshot.paramMap.get('catId');
    const prodId = this.route.snapshot.paramMap.get('prodId');
    console.log('Component Loaded - Fetching data for:', { catId, prodId });

    if (catId && prodId) {
      this.productService.getProductDetail(catId, prodId).subscribe({
        next: (data) => {
          console.log('Data received from AWS:', data);
          
          // בדיקה אם הנתונים הגיעו כמערך או כאובייקט
          this.product = Array.isArray(data) ? data[0] : data;
          
          // עדכון ידני של ה-UI למקרה ש-Angular פספסה את השינוי האסינכרוני
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error fetching product details:', err);
          alert('שגיאה בטעינת נתוני המוצר');
        }
      });
    }
  }
}
