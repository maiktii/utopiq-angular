import { Component, EventEmitter, Output } from '@angular/core';
import { Creditur } from '../interface/creditur';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'shared-input',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss'
})
export class InputComponent {

  formCreditur : FormGroup;

  // creditur : Creditur = {
  //   name : '',
  //   age :0,
  //   job : '',
  //   dp : 0,
  //   hargaMotor : 0,
  //   pendapatan : 0
  // }

  constructor(){
    this.formCreditur = new FormGroup({
      name : new FormControl('', Validators.required),
      age : new FormControl('', Validators.required),
      job : new FormControl('', Validators.required),
      dp : new FormControl('', Validators.required),
      hargaMotor : new FormControl('', Validators.required),
      pendapatan : new FormControl('', Validators.required)
    });
  }

  @Output() clickEvent = new EventEmitter<Creditur>();
  submissionOnClick(){
    // this.clickEvent.emit({...this.creditur});
    // console.log('event')
    this.clickEvent.emit({...this.formCreditur.value});
  }
}
