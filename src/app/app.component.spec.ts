import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { ShopownerService } from './owner.service';
import { of } from 'rxjs';

describe('AppComponent', () => {
  let service: ShopownerService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, FormsModule],
      declarations: [AppComponent],
      providers: [ShopownerService]
    }).compileComponents();

    service = TestBed.inject(ShopownerService);
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should load shop owners on init', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    spyOn(service, 'getAllShopOwners').and.returnValue(of([]));
    app.ngOnInit();

    expect(service.getAllShopOwners).toHaveBeenCalled();
    expect(app.shopOwners.length).toBe(0);
  });
});
