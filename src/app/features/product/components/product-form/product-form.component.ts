import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { ProductService } from '../../services/product.service';

// DTO (adjust path if needed)
import { ProductRequestDTO } from '../../models/product.model';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    CommonModule
  ],
  templateUrl: './product-form.component.html'
})

export class ProductFormComponent implements OnInit {

  form!: FormGroup<{
    name: FormControl<string>;
    price: FormControl<number>;
  }>;
  id: number | null = null;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private service: ProductService
  ) { }

  ngOnInit(): void {
    //  Initialize form (fix for "fb used before initialization")
    this.form = this.fb.group({
      name: this.fb.nonNullable.control('', [
        Validators.required, Validators.minLength(2)
      ]),
      price: this.fb.nonNullable.control(0, [
        Validators.required, Validators.min(1)
      ])
    });

    // Check if edit mode
    this.id = this.route.snapshot.params['id'];

    if (this.id) {
      this.isEditMode = true;
      this.loadProduct(this.id);
    }
  }

  // Load existing product (for edit)
  loadProduct(id: number): void {
    this.service.getById(id).subscribe({
      next: (res) => {
        this.form.patchValue({
          name: res.name,
          price: res.price
        });
      },
      error: (err) => {
        console.error('Error loading product', err);
      }
    });
  }

  // Submit handler (Create / Update)
  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    //  Fix DTO type issue (no null/undefined)
    const payload: ProductRequestDTO = {
      name: this.form.value.name ?? '',
      price: this.form.value.price ?? 0
    };

    if (this.isEditMode && this.id) {
      this.updateProduct(this.id, payload);
    } else {
      this.createProduct(payload);
    }
  }

  // Create
  createProduct(payload: ProductRequestDTO): void {
    this.service.create(payload).subscribe({
      next: () => {
        console.log('Product created successfully');
        this.form.reset();
      },
      error: (err) => {
        console.error('Create failed', err);
      }
    });
  }

  //  Update
  updateProduct(id: number, payload: ProductRequestDTO): void {
    this.service.update(id, payload).subscribe({
      next: () => {
        console.log('Product updated successfully');
      },
      error: (err) => {
        console.error('Update failed', err);
      }
    });
  }

  //  Getter for template validation
  get f() {
      return this.form.controls;
  }
}