import { Component, OnInit } from '@angular/core';
import { AnnualSummaryComponent } from './annual-summary/annual-summary.component';
import { CustomersListComponent } from './customers-list/customers-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AnnualSummaryComponent,
    CustomersListComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  permission: string = '';

  getPermission(): Promise<string> {

    return new Promise((resolve, reject) => {

      setTimeout(() => {
        resolve('manager');
      }, 3000);

    });

  }

  ngOnInit() {

    this.getPermission()
      .then(permission => {
        this.permission = permission;
      })
      .catch(error => {
        console.log('Error:', error);
      });

  }

}
