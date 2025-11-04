import {Component, WritableSignal} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {ListService} from '../../../core/services/list.service';
import {ListModel} from '../../../core/models/list.model';

@Component({
  selector: 'app-list-form',
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './list-form.html',
  styleUrl: './list-form.css',
})
export class ListForm {
  listForm: FormGroup;

  constructor(public fb: FormBuilder, private listService: ListService) {
    this.listForm = this.fb.group({
      name: ['', [Validators.required]],
    });
  }

  onSubmit(e: SubmitEvent) {
    if (this.listForm.valid) {
      e.preventDefault();
      console.log(this.listForm.value);
      this.listService.addList(this.listForm.value).subscribe({
        next: () => {
          this.listForm.reset();
          this.listService.getLists().subscribe();
        }
      });
    }
  }
}
