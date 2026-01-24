import {Component, Input, Self, Optional} from '@angular/core';
import {ControlValueAccessor, FormsModule, NgControl} from '@angular/forms';

@Component({
  selector: 'app-input-text',
  templateUrl: './input-text.html',
  styleUrls: ['./input-text.css'],
  imports: [
    FormsModule
  ]
})
export class InputText implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() type: 'text' | 'password' | 'email' = 'text';
  @Input() error: string = ''

  value: string = '';
  disabled = false;

  // Fonctions de rappel (callbacks)
  onChange: any = () => {};
  onTouched: any = () => {};

  constructor(@Self() @Optional() public controlDir: NgControl) {
    if (this.controlDir) {
      // On lie le composant à la logique des formulaires Angular
      this.controlDir.valueAccessor = this;
    }
  }

  // Écrit la valeur depuis le modèle vers la vue
  writeValue(val: string): void {
    this.value = val;
  }
  // Enregistre une fonction pour notifier Angular d'un changement
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  // Enregistre une fonction pour notifier Angular qu'un champ a été touché
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
