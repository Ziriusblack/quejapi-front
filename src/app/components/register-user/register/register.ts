import { Component, inject, signal, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterRequest } from '../../../models/register-request';
import { Router, RouterLink } from '@angular/router';
import { passwordMatchValidator } from '../../../shared/validators/password-match-validator';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  errorMessage: string | null = null;
  maxDate = signal<string>(''); 
  showPassword = false;
  showConfirmPassword = false;
  genderOptions = [
    {label:"Masculino", value:0},
    {label:"Femenino", value:1},
    {label:"Otro", value:2}
  ];

  registerForm = new FormGroup({
    firstname: new FormControl('',[ Validators.required, Validators.minLength(2)]),
    lastname: new FormControl('',[ Validators.required, Validators.minLength(2)]),
    email: new FormControl('',[ Validators.required, Validators.email]),
    password: new FormControl('',[ Validators.required, Validators.minLength(8)]),  
    confirmPassword: new FormControl('',[ Validators.required, Validators.minLength(8)]),
    birthdate: new FormControl('',[ Validators.required]),    
    gender: new FormControl(0,[ Validators.required])    
  },{validators: passwordMatchValidator()});

  // Se ejecuta al cargar la página y calcula la fecha máxima (hace 18 años)
  ngOnInit() {
    const today = new Date();
    const maxYear = today.getFullYear() - 18;
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    
    // Formato YYYY-MM-DD requerido por el input type="date"
    this.maxDate.set(`${maxYear}-${month}-${day}`);
  }

  registerUser() {
    let registerRequest:RegisterRequest = {
      firstname: this.registerForm.value.firstname||'',
      lastname: this.registerForm.value.lastname||'',
      email: this.registerForm.value.email||'',
      password: this.registerForm.value.password||'',
      birthdate: this.registerForm.value.birthdate||'',
      gender: Number(this.registerForm.value.gender) || 0
    }

    this.authService.register(registerRequest).subscribe({
      next: (response) => {
        this.router.navigate(['/login']); 
      },
      error: (error) => {        
        this.errorMessage = error.status === 409
          ? 'Ya existe una cuenta con ese correo. Inicie sesión o recupere su contraseña.'
          : 'Parece que hubo un error. Intente nuevamente en un momento.';
      }
    });
  }

  goHome() {
    this.router.navigate(['/']); 
  }

  get firstname() { return this.registerForm.get('firstname'); }
  get lastname() { return this.registerForm.get('lastname'); }
  get email() { return this.registerForm.get('email'); }
  get password() { return this.registerForm.get('password'); }
  get confirmPassword() { return this.registerForm.get('confirmPassword'); }
  get birthdate() { return this.registerForm.get('birthdate'); }
  get gender() { return this.registerForm.get('gender'); }
}