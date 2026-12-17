import {Component, OnInit} from '@angular/core';
import {IonButton, IonIcon} from "@ionic/angular";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-boton-crear',
  templateUrl: './boton-crear.component.html',
  styleUrls: ['./boton-crear.component.scss'],
  imports: [
    IonButton,
    RouterLink,
    IonIcon
  ],
})
export class BotonCrearComponent implements OnInit {

  constructor() {
  }

  ngOnInit() {
  }

}
