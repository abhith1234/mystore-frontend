import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../user.service';
import { AddressAddComponent } from '../address-add/address-add.component';
import { AddressEditComponent } from '../address-edit/address-edit.component';

@Component({
  selector: 'app-address-list',
  template: `
    <div class="container">
      <h3 class="title">Addresses</h3>
      <button (click)="onAdd()" class="btn btn-primary" style="margin: 30px;">Add Address</button>
      <table class="table table-striped table-hover table-bordered">
        <thead>
          <tr>
            <th>No</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let address of addresses; let i = index">
            <td>{{ i + 1 }}</td>
            <td>{{ address.street }}, {{ address.city }}, {{ address.state }}, {{ address.country }}, {{ address.zipCode }}</td>
            <td>
              <button (click)="onEdit(address)" class="btn btn-primary">Edit</button>
              <button (click)="onDelete(address)" class="btn btn-outline-primary" style="margin-left: 20px;">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class AddressListComponent implements OnInit {
  addresses: any[] = [];
  constructor(private toastr: ToastrService, private service: UserService, private modal: NgbModal) { }

  ngOnInit(): void {
    this.loadAddresses();
  }

  loadAddresses() {

    const observable = this.service.getUserAddresses();
    observable.subscribe(response => {

      this.addresses = response as any[];

    }, error => {
      this.toastr.error(error.error);
    });
  }

  onAdd() {
    const modalRef = this.modal.open(AddressAddComponent, { size: 'lg' });
    modalRef.result.finally(() => {
      this.loadAddresses();
    });
  }

  onEdit(address: any) {
    const modalRef = this.modal.open(AddressEditComponent, { size: 'lg' });
    const component = modalRef.componentInstance as AddressEditComponent;
    component.street = address.street;
    component.city = address.city;
    component.state = address.state;
    component.country = address.country;
    component.zipCode = address.zipCode;
    component.id = address.id;
    modalRef.result.finally(() => {
      this.loadAddresses();
    });
  }

  onDelete(address: any) {
    this.service.deleteAddress(address.id).subscribe(() => {
      this.loadAddresses();
    }, error => {
      this.toastr.error(error.error);
    });
  }

}
