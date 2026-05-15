import { Component } from '@angular/core';

import { AutenticacionComponent } from './autenticacion/autenticacion.component';
import { RecursosAprendizajeComponent } from './recursos-aprendizaje/recursos-aprendizaje.component';

@Component({
  selector: 'app-raiz',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [AutenticacionComponent, RecursosAprendizajeComponent],
})
export class App {
}
