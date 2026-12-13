import { Component } from '@angular/core';

@Component({
  selector: 'app-annual-summary',
  standalone: true,
  templateUrl: './annual-summary.component.html',
  styleUrl: './annual-summary.component.css'
})
export class AnnualSummaryComponent {

  income = 250000;
  expenses = 120000;
  advertisements = 35;
  customers = 180;
  sales = 420;

}
