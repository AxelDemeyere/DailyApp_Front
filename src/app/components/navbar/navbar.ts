import { Component } from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MenuItem} from '../../core/models/menu-item.model';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {MatListItem, MatNavList} from '@angular/material/list';
import {NgStyle} from '@angular/common';

@Component({
  selector: 'navbar',
  imports: [
    MatIcon,
    RouterLink,
    RouterLinkActive,
    MatNavList,
    MatListItem,
    NgStyle,
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  items : MenuItem[] = [
    {name: 'Accueil', path: '/home', icon: 'home', color: 'rgba(76,175,80,0.3)'},
    {name: 'Listes', path: '/lists', icon: 'list', color: 'rgba(33,150,243,0.3)' },
    {name: 'Daily', path: '/daily', icon: 'calendar_today', color: 'rgba(255,152,0,0.3)' },
    {name: 'Historique', path: '/history', icon: 'history', color: 'rgba(156,39,176,0.3)' },
    {name: 'Gages', path: '/challenges', icon: 'emoji_events', color: 'rgba(244,67,54,0.3)'},
  ];

}
