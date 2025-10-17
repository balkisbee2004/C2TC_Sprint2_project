import { Component, OnInit } from '@angular/core';
import { ShopownerService, ShopOwner } from './owner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  shopOwners: ShopOwner[] = [];
  selectedOwner: ShopOwner = this.resetOwner();

  constructor(private service: ShopownerService) {}

  ngOnInit(): void {
    this.loadShopOwners();
  }

  resetOwner(): ShopOwner {
    return {
      ownerName: '',
      email: '',
      phoneNumber: '',
      shopName: '',
      shopAddress: '',
      city: '',
      state: '',
      country: ''
    };
  }

  loadShopOwners() {
    this.service.getAllShopOwners().subscribe(data => this.shopOwners = data);
  }

  saveOwner() {
    if (this.selectedOwner.id) {
      this.service.updateShopOwner(this.selectedOwner.id, this.selectedOwner).subscribe(() => {
        this.loadShopOwners();
        this.selectedOwner = this.resetOwner();
      });
    } else {
      this.service.createShopOwner(this.selectedOwner).subscribe(() => {
        this.loadShopOwners();
        this.selectedOwner = this.resetOwner();
      });
    }
  }

  editOwner(owner: ShopOwner) {
    this.selectedOwner = { ...owner };
  }

  deleteOwner(id: number) {
    this.service.deleteShopOwner(id).subscribe(() => this.loadShopOwners());
  }
}
