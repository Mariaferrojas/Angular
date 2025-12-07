import { Component, OnInit } from '@angular/core';
import { ComunicacionService } from '../../services/comunicacion';

@Component({
  selector: 'app-componente1',
  templateUrl: './componente1.html',
  styleUrls: ['./componente1.scss']
})
export class Componente1Component implements OnInit {

  menuActual: string = 'menu1';

  constructor(private comunicacionService: ComunicacionService) { }

  ngOnInit(): void {
    // Suscribirse para saber qué menú está seleccionado
    this.comunicacionService.menuSeleccionado$.subscribe((menu: string) => {
      this.menuActual = menu;
    });
  }

  cambiarMenu(menu: string) {
    this.comunicacionService.cambiarMenu(menu);
  }

}