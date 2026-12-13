import { Component } from '@angular/core';

@Component({
  selector: 'app-customers-list',
  standalone: true,
  templateUrl: './customers-list.component.html',
  styleUrl: './customers-list.component.css'
})
export class CustomersListComponent {

  customers = [
    { name: 'דוד כהן', phone: '050-1234567' },
    { name: 'משה לוי', phone: '052-1234567' },
    { name: 'יוסף ישראלי', phone: '054-1234567' },
    { name: 'אברהם פריד', phone: '053-1234567' }
  ];

}