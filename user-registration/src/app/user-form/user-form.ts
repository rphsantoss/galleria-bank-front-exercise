import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'user-form',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export class UserForm {
  user = {
    name: '',
    age: null,
    address: '',
    cep: '',
    profession: ''
  };

  onSubmit() {
    console.log(this.user);
  }
}
