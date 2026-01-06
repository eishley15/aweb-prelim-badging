import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-join',
  imports: [FormsModule],
  templateUrl: './join.html',
  styleUrl: './join.css',
})
export class Join {
  firstName = 'Kyle';
  lastName = 'Payawal';
  email = 'kgpayawal@gmail.com';
  institution = 'Holy Angel University';
}
