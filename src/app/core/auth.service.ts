import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  login(email: string, password: string) {
    // TODO: Integrate Firebase or your backend
    console.log('Login request', { email, password });
  }

  register(data: any) {
    // TODO: Send to backend
    console.log('Registering user', data);
  }

  constructor() { }
}
