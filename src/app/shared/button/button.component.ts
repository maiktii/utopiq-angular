import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'shared-button',
  standalone: true,
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {
  @Input() label: string = 'Ini dari button component';

  @Output() clickEvent = new EventEmitter<string>();


  onClick(){
    this.clickEvent.emit("Button clicked dari childeren")
  }
}
