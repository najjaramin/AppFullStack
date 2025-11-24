import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-premier',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="premier-component">
      <h2>Premier Component</h2>
      <!-- Add your component content here -->
    </div>
  `,
  styles: [`
    .premier-component {
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 4px;
      margin-top: 20px;
    }
  `]
})
export class PremierComponent {
  // Component logic goes here
}
