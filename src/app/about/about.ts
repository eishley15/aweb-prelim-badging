import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  showNotification(): void {
    alert('🎉 Thanks for clicking! Your free gift is on the way.');
  }
}
