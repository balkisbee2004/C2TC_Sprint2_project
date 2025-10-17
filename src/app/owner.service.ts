import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ShopOwner {
  id?: number;
  ownerName: string;
  email: string;
  phoneNumber: string;
  shopName: string;
  shopAddress: string;
  city: string;
  state: string;
  country: string;
}

@Injectable({
  providedIn: 'root'
})
export class ShopownerService {

  private baseUrl = 'http://localhost:8080/shopowners';

  constructor(private http: HttpClient) {}

  createShopOwner(shopOwner: ShopOwner): Observable<ShopOwner> {
    return this.http.post<ShopOwner>(this.baseUrl, shopOwner);
  }

  getAllShopOwners(): Observable<ShopOwner[]> {
    return this.http.get<ShopOwner[]>(this.baseUrl);
  }

  getShopOwnerById(id: number): Observable<ShopOwner> {
    return this.http.get<ShopOwner>(`${this.baseUrl}/${id}`);
  }

  updateShopOwner(id: number, shopOwner: ShopOwner): Observable<ShopOwner> {
    return this.http.put<ShopOwner>(`${this.baseUrl}/${id}`, shopOwner);
  }

  deleteShopOwner(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, { responseType: 'text' });
  }
}
