import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductRoutingModule } from './product-routing.module';
import { GalleryComponent } from './gallery/gallery.component';
import { CartComponent } from './cart/cart.component';
import { FormsModule } from '@angular/forms';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { ScrollingModule } from '@angular/cdk/scrolling';
@NgModule({
  declarations: [GalleryComponent, CartComponent],
  imports: [
    CommonModule,
    NgbAccordionModule,
    ProductRoutingModule,
    FormsModule,
    ScrollingModule
  ]
})
export class ProductModule { }
