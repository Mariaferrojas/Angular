import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ComunicacionService, MenuData } from '../../services/comunicacion';

@Component({
  selector: 'app-componente2',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './componente2.html',
  styleUrls: ['./componente2.scss']
})
export class Componente2 implements OnInit {

  menuData: MenuData = { titulo: '', opciones: [] };

  constructor(private comunicacionService: ComunicacionService) { }

  ngOnInit(): void {
    this.comunicacionService.menuSeleccionado$.subscribe(menu => {
      this.menuData = this.comunicacionService.obtenerMenuData(menu);
    });
  }

}