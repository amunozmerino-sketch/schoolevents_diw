import {Component, input, OnInit} from '@angular/core';
import {IonHeader, IonToolbar} from "@ionic/angular";

@Component({
  selector: 'app-cabecera',
  templateUrl: './cabecera.component.html',
  styleUrls: ['./cabecera.component.scss'],
  imports: [
    IonHeader,
    IonToolbar
  ],
})
export class CabeceraComponent implements OnInit {
  titulo = input.required<string>()

  constructor() {
  }

  ngOnInit() {
  }

}
