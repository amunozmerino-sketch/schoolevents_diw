import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonRouterLink,
  IonAvatar,
  IonIcon, IonToggle, IonList, IonItem, IonLabel
} from '@ionic/angular';
import {RouterLink} from "@angular/router";
import {CabeceraComponent} from "../../componentes/cabecera/cabecera.component";

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, RouterLink, IonRouterLink, IonAvatar, IonIcon, IonToggle, IonList, IonItem, CabeceraComponent, IonLabel]
})
export class PerfilPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
