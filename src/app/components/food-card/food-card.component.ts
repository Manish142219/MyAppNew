import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-food-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './food-card.component.html'
})
export class FoodCardComponent implements OnInit {

  @Input() showCard: boolean = false;

  currentDate!: string;
  currentTime!: string;

  ngOnInit() {
    this.updateDateTime();
  }

  updateDateTime() {
    const now = new Date();

    this.currentDate = now.toLocaleDateString('en-GB');
    this.currentTime = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}