import { Component, inject, signal } from '@angular/core';
import { Conference } from '../../../models/conference';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, Card, Favorite],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {

  x = signal(1);
  confService = inject(ConfServices);

  constructor() {
    this.x.set(2);
    console.log(this.x());
  }

  searchItem: string = "";
  title: string = "Liste des conferences";

  favoriteListe = signal<Conference[]>([]);

  // les données viennent du service (même signal)
  confList = this.confService.confList;

  addToFavorite(conf: Conference) {
    if (this.favoriteListe().some(f => f.id === conf.id)) {
      return alert('la conference existe deja dans la liste');
    } else {
      this.favoriteListe.update(list => [...list, conf]);
      return;
    }
  }


   likeConference(conf: Conference) {
    return this.confService.confList.update(list =>
      list.map(c =>
        c.id === conf.id
          ? { ...c, nbLikes: c.nbLikes + 1 }
          : c
      )
    );
  }

  search() {
    return this.confService.getlist().filter((conf) =>
      conf.titre.toLowerCase().includes(this.searchItem.toLowerCase())
    );
  }
}