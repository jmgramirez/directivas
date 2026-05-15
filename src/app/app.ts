import { Component, computed, inject } from '@angular/core';

import { AutenticacionComponent } from './autenticacion/autenticacion.component';
import { RecursosAprendizajeComponent } from './recursos-aprendizaje/recursos-aprendizaje.component';
import { AutenticacionService } from './autenticacion/autenticacion.service';
import { NgIf } from '@angular/common';
import { Autenticacion } from './autenticacion/autenticacion';

@Component({
  selector: 'app-raiz',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [AutenticacionComponent, RecursosAprendizajeComponent, NgIf, Autenticacion],
})
export class App {


  private autenticacionService = inject(AutenticacionService);

  isAdmin = computed(() => this.autenticacionService.permisoActivo() === 'admin');
}
