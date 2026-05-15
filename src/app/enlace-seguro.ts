import { Directive, input } from '@angular/core';

@Directive({
  selector: 'a[appEnlaceSeguro]',
  standalone: true,
  host: {
    '(click)': 'confirmarEnlaceSeguro($event)'
  }
})
export class EnlaceSeguro {

  parametro = input('miApp', {alias: 'appEnlaceSeguro'});

  constructor() {
    console.log('EnlaceSeguro: Esta activa la directiva para asegurar que los enlaces sean seguros.');
  }

  confirmarEnlaceSeguro(event: MouseEvent) {
    const isConfirmed = window.confirm('¿Estás seguro de que quieres visitar este enlace?');
    if (!isConfirmed) {
      event.preventDefault();
    }
    const enlace = (event.target as HTMLAnchorElement).href;
    (event.target as HTMLAnchorElement).href = enlace + '?from=' + this.parametro();

    console.log('EnlaceSeguro: El usuario ha confirmado visitar el enlace:', enlace);
    
    return;
  }
}
