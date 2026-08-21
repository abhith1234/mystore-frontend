import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from '../user.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-address-edit',
  templateUrl: './address-edit.component.html',
  styleUrls: ['./address-edit.component.css']
})
export class AddressEditComponent implements OnInit {
  street: string = '';
  city: string = '';
  state: string = '';
  country: string = '';
  zipCode: string = '';
  id: number = 0;
  constructor(private modal: NgbModal, private service: UserService, private toastr: ToastrService) { }

  ngOnInit(): void {
  }

  onUpdate() {
    if (this.street.length === 0) {
      this.toastr.warning('Please, Enter street');
    }
    else if (this.city.length === 0) {
      this.toastr.warning('Please, Enter city');
    }
    else {
      this.service.updateAddress(this.street, this.city, this.state, this.country, this.zipCode, this.id)
        .subscribe(response => {

          this.modal.dismissAll('ok');

        }, error => {
          this.toastr.error('Something went wrong');
        });
    }
  }

  onCancel() {
    this.modal.dismissAll('cancel');
  }

}
