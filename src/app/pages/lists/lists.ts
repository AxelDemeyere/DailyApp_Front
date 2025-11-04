import { Component } from '@angular/core';
import {ListForm} from '../../components/lists/list-form/list-form';
import {ListDisplay} from '../../components/lists/list-display/list-display';

@Component({
  selector: 'app-lists',
  imports: [
    ListForm,
    ListDisplay
  ],
  templateUrl: './lists.html',
  styleUrl: './lists.css',
})
export class Lists {

}
