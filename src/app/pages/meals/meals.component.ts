import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileCardComponent } from '../../components/profile-card/profile-card.component';
import { FoodCardComponent } from '../../components/food-card/food-card.component';

@Component({
  selector: 'app-meals',
  standalone: true,
  imports: [CommonModule, ProfileCardComponent, FoodCardComponent],
  templateUrl: './meals.component.html',
  styleUrls: ['./meals.component.css']
})
export class MealsComponent {

  isScanned = false;

  onScanClick() {
    this.isScanned = true;
  }
}