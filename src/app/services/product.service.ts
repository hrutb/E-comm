import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { BackendProduct, Product } from '../models/product.model';
import { environment } from '../../environment/environment.prod';

@Injectable({
   providedIn: 'root'
  })
    
export class ProductService {
  private readonly apiUrl = environment.base_url;
  constructor(private http: HttpClient) {}

  getProducts(page = 1, limit = 100): Observable<Product[]> {
     // this code is for pagination
    const params = new HttpParams() // used to create query parameters from the HTTP request
      .set('page', page)
      .set('limit', limit);
                        //{params} attaches the pagination to the request
    return this.http.get<{ success: boolean; data?: BackendProduct[] }>(this.apiUrl, { params }).pipe(
      map(response => (response.data ?? []).map(product => this.mapProduct(product)))
    );
  }

  searchProducts(products: Product[], query: string): Product[] {
    const value = query.trim().toLowerCase();
    if (!value) return products;

    return products.filter(product =>
      product.name.toLowerCase().includes(value) ||
      product.category.toLowerCase().includes(value) ||
      product.brand.toLowerCase().includes(value)
    );
  }

  private mapProduct(product: BackendProduct): Product {
    const categoryPath = product.product_category_tree?.[0]?.split(' >> ') ?? [];

    return {
      id: product._id,
      name: product.product_name,
      category: categoryPath[1] || categoryPath[0] || 'General',
      price: Number(product.discounted_price ?? product.retail_price ?? 0),
      originalPrice: Number(product.retail_price ?? product.discounted_price ?? 0),
      stock: product.discounted_price ? 25 : 0,
      image: product.image?.[0] || 'https://via.placeholder.com/300x300?text=No+Image',
      brand: product.brand || 'Unknown',
      rating: product.product_rating ?? 'No rating'
    };
  }
}
