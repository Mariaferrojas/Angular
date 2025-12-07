import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface MenuData {
  titulo: string;
  opciones: OpcionNav[];
}

export interface OpcionNav {
  texto: string;
  ruta: string;
  funcional: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ComunicacionService {

  private menuSeleccionado = new BehaviorSubject<string>('menu1');
  menuSeleccionado$ = this.menuSeleccionado.asObservable();

  private menus: { [key: string]: MenuData } = {
    menu1: {
      titulo: 'Menú 1',
      opciones: [
        { texto: 'Inicio', ruta: '/home', funcional: true },
        { texto: 'Acerca de', ruta: '/about', funcional: true },
        { texto: 'Contacto', ruta: '/contact', funcional: true },
        { texto: 'Extra 1', ruta: '#', funcional: false },
        { texto: 'Extra 2', ruta: '#', funcional: false }
      ]
    },
    menu2: {
      titulo: 'Menú 2',
      opciones: [
        { texto: 'Home', ruta: '/home', funcional: true },
        { texto: 'Sobre nosotros', ruta: '/about', funcional: true },
        { texto: 'Contáctanos', ruta: '/contact', funcional: true },
        { texto: 'Extra 3', ruta: '#', funcional: false },
        { texto: 'Extra 4', ruta: '#', funcional: false }
      ]
    },
    menu3: {
      titulo: 'Menú 3',
      opciones: [
        { texto: 'Página principal', ruta: '/home', funcional: true },
        { texto: 'Información', ruta: '/about', funcional: true },
        { texto: 'Datos de contacto', ruta: '/contact', funcional: true },
        { texto: 'Extra 5', ruta: '#', funcional: false },
        { texto: 'Extra 6', ruta: '#', funcional: false }
      ]
    }
  };

  constructor() { }

  cambiarMenu(menu: string) {
    if (this.menus[menu]) {
      this.menuSeleccionado.next(menu);
    }
  }

  obtenerMenuData(menu: string): MenuData {
    return this.menus[menu];
  }
}