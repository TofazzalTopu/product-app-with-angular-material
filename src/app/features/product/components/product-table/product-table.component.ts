import { AfterViewInit, Component, OnInit, ViewChild } from "@angular/core";
import { MatTableDataSource, MatTableModule } from "@angular/material/table";
import { ProductResponseDTO } from "../../models/product.model";
import { MatPaginator, MatPaginatorModule } from "@angular/material/paginator";
import { ProductService } from "../../services/product.service";
import { Router } from "@angular/router";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatCardModule } from "@angular/material/card";
import { MatToolbarModule } from "@angular/material/toolbar";
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatToolbarModule,
    CommonModule
  ],
  templateUrl: './product-table.component.html'
})

export class ProductTableComponent implements OnInit, AfterViewInit {

  displayedColumns = ['id', 'name', 'price', 'actions'];
  dataSource = new MatTableDataSource<ProductResponseDTO>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private service: ProductService, private router: Router) {}

  ngOnInit() {
    this.load();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  load() {
    this.service.getAll().subscribe({
      next: data => this.dataSource.data = data,
      error: err => console.error(err)
    });
  }

  search(value: string) {
    this.service.search(value).subscribe({
      next: data => {
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
      },
      error: err => console.error(err)
    });
  }

  edit(id: number) {
    this.router.navigate(['/products/edit', id]);
  }

  delete(id: number) {
    if (confirm('Are you sure?')) {
      this.service.delete(id).subscribe(() => this.load());
    }
  }
}