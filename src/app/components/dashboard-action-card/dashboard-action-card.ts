import {Component, Input} from '@angular/core';
import {MatIcon} from '@angular/material/icon';

export type DashboardActionCardItem = {
  amount: number;
  amountTitle: string;
  title: string;
  description: string;
  icon: string;
  action: () => void;

};

@Component({
  selector: 'dashboard-action-card',
  imports: [
    MatIcon
  ],
  templateUrl: './dashboard-action-card.html',
  styleUrl: './dashboard-action-card.css',
})
export class DashboardActionCard {
  @Input() item!: DashboardActionCardItem
}
