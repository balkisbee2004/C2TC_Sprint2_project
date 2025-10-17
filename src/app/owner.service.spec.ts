import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ShopownerService, ShopOwner } from './owner.service';

describe('ShopownerService', () => {
  let service: ShopownerService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ShopownerService]
    });
    service = TestBed.inject(ShopownerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch all shop owners', () => {
    const dummyOwners: ShopOwner[] = [
      { id: 1, ownerName: 'John', email: 'john@example.com', phoneNumber: '123', shopName: 'Shop1', shopAddress: 'Address1', city: 'City', state: 'State', country: 'Country' }
    ];

    service.getAllShopOwners().subscribe(owners => {
      expect(owners.length).toBe(1);
      expect(owners).toEqual(dummyOwners);
    });

    const req = httpMock.expectOne('http://localhost:8080/shopowners');
    expect(req.request.method).toBe('GET');
    req.flush(dummyOwners);
  });
});
