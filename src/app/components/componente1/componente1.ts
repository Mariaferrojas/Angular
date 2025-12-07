import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComunicacionService } from '../../services/comunicacion';

@Component({
  selector: 'app-componente1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './componente1.html',
  styleUrls: ['./componente1.scss'],
})
export class Componente1 {
  menuActual: string = 'menu1';

  constructor(private comunicacion: ComunicacionService) {
    this.comunicacion.menuSeleccionado$.subscribe(m => this.menuActual = m);
  }

  cambiarMenu(menu: string) {
    this.comunicacion.cambiarMenu(menu);
  }

}
