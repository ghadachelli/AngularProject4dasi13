import { Component, input } from '@angular/core';
import { Conference } from '../../models/conference';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-favorite',
  imports: [CommonModule],
  templateUrl: './favorite.html',
  styleUrl: './favorite.css',
})
export class Favorite {

  favConf = input.required<Conference>();

}