import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, throwError } from 'rxjs';
import { ProductRequestDTO, ProductResponseDTO } from '../models/product.model';


@Injectable({ providedIn: 'root' })
export class ProductService {

  private baseUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<ProductResponseDTO[]> {
    return this.http.get<ProductResponseDTO[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<ProductResponseDTO>(`${this.baseUrl}/${id}`);
  }

  create(dto: ProductRequestDTO) {
    return this.http.post<ProductResponseDTO>(this.baseUrl, dto);
  }

  update(id: number, dto: ProductRequestDTO) {
    return this.http.put<ProductResponseDTO>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  search(name: string, skip = 0, limit = 10) {
    const params = new HttpParams()
      .set('name', name)
      .set('skip', skip)
      .set('limit', limit);

    return this.http.get<ProductResponseDTO[]>(`${this.baseUrl}/search/pagination`, { params });
  }
}