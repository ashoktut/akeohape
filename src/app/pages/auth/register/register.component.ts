import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MaterialModule } from '../../../shared/material/material.module';

@Component({
  selector: 'app-register',
  imports: [MatCardModule, ReactiveFormsModule, MatFormFieldModule, MaterialModule],
  templateUrl: './register.component.html',
  styleUrl: '../auth-card.css'
})
export class RegisterComponent {
  constructor(private fb: FormBuilder) {}

  registerForm = new FormGroup({
    name: new FormControl(['', Validators.required]),
    email: new FormControl(['', Validators.required, Validators.email]),
    password: new FormControl(['', Validators.required]),
  });

  get name() {
    return this.registerForm.get('name')!;
  }

  get email() {
    return this.registerForm.get('email')!;
  }

  get password() {
    return this.registerForm.get('password')!;
  }

  onSubmit() {
    if (this.registerForm.valid) {
      console.log('Registering', this.registerForm.value);
      // TODO: AuthService integration
    }
  }
}
