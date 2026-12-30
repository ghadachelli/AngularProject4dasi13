import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../../models/conference';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, Card, Favorite],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList implements OnInit {
  x = signal(1);
  title = 'Liste des conferences';
  searchItem = '';

  confList = signal<Conference[]>([]);
  favoriteListe = signal<Conference[]>([]);

  constructor(private confService: ConfServices) {
    this.x.set(2);
    console.log(this.x());
    this.confService.getlist().subscribe(data=>this.confList.set(data))
  }

  ngOnInit() {
    // charge les données depuis db.json
    this.confService.getlist().subscribe(list => this.confList.set(list));
  }

  addToFavorite(conf: Conference) {
    if (this.favoriteListe().some(f => f.id === conf.id)) {
      alert('la conference existe deja dans la liste');
      return;
    }
    this.favoriteListe.update(list => [...list, conf]);
  }

  likeConference(conf: Conference) {
    this.confList.update(list =>
      list.map(c => (c.id === conf.id ? { ...c, nbLikes: c.nbLikes + 1 } : c))
    );
  }

   search() {
    return this.confList().filter((conf: Conference) =>
      conf.titre.toLowerCase().includes(this.searchItem.toLowerCase())
    );
  }
}