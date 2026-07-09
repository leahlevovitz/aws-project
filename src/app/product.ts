import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class productService {
  constructor(private http: HttpClient) {
    console.log('PRODUCT SERVICE INITIALIZED');
  }

  /**
   * מקבלת categoryId ושולחת GET ל‑Lambda
   */
  getProducts(categoryId: string): Observable<any> {
    // ניקוי הפרמטרים
    categoryId = (categoryId || '').toString().trim();

    if (!categoryId) {
      console.error('Critical Error: categoryId is missing!');
      return new Observable();
    }

    // URL מלא ל‑Lambda
    const url = `https://p2hf46bizpelsajha3c6ifeimq0mqddk.lambda-url.us-east-1.on.aws/?category_id=${categoryId}`;

    // Logging ברור כדי לוודא הקריאה יוצאת
    console.log('[ProductService] Sending GET to:', url);

    return this.http.get(url, {
      observe: 'response' // מאפשר לראות את ה‑status ב‑subscribe
    });
  }

  /**
   * מקבלת categoryId + productId ושולחת GET ל‑Lambda
   */
  getProductDetail(categoryId: string, productId: string): Observable<any> {
    categoryId = (categoryId || '').toString().trim();
    productId = (productId || '').toString().trim();

    if (!categoryId || !productId) {
      console.error('Critical Error: missing categoryId or productId!');
      return new Observable();
    }

    const url = `https://th4er52p77zbdz5oflc334bume0kbrib.lambda-url.us-east-1.on.aws/?category_id=${categoryId}&product_id=${productId}`;

    console.log('[ProductService] Sending GET to:', url);

    return this.http.get(url, {
      observe: 'response'
    });
  }
}
