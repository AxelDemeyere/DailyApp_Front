import {Component, OnInit, WritableSignal} from '@angular/core';
import {ListModel} from '../../../core/models/list.model';
import {ListService} from '../../../core/services/list.service';
import {MatIcon} from '@angular/material/icon';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-list-display',
  imports: [
    MatIcon,
    ReactiveFormsModule
  ],
  templateUrl: './list-display.html',
  styleUrl: './list-display.css',
})
export class ListDisplay implements OnInit {
  lists: WritableSignal<ListModel[]>;
  selectedListId: number = 0; // Propriété pour stocker l'ID de la liste sélectionnée

  participantForm: FormGroup;

  constructor(private listService: ListService, public fb: FormBuilder) {
    this.lists = this.listService.lists;

    this.participantForm = this.fb.group({
      name: ['', [Validators.required]]
    })
  }

  onSubmit(e: SubmitEvent) {
    if (this.participantForm.valid && this.selectedListId > 0) {
      e.preventDefault();
      console.log(this.participantForm.value);
      this.listService.addParticipantToList(
        this.selectedListId, // Utilise la propriété selectedListId
        this.participantForm.get('name')?.value
      ).subscribe(
        {
          next: () => {
            this.listService.getLists().subscribe();
            this.participantForm.reset();
            this.selectedListId = 0;
          }
        }
      );

    }
  }

  ngOnInit() {
    this.listService.getLists().subscribe();
  }

  onDelete(id: number) {
    this.listService.deleteList(id).subscribe();
  }

  onDeleteParticipantFromList(listId: number, participantId: number) {
    this.listService.removeParticipantFromList(listId, participantId).subscribe();
  }

  setSelectedList(listId: number) {
    this.selectedListId = listId;
  }
}
