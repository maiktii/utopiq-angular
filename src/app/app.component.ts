import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonComponent } from './shared/button/button.component';
import { InputComponent } from './shared/input/input.component';
import { TableComponent } from './shared/table/table.component';
import { Creditur } from './shared/interface/creditur';
// import { NgForOf } from "../../node_modules/@angular/common/index";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    ButtonComponent,
    // InputComponent,
    TableComponent,
    CommonModule
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'fif-september';
  label: string = 'Ini dari app component'

  name : string = 'test';
  age : number = 21;
  job : string = 'test';
  dp : number = 100000;
  hargaMotor : number = 100000;
  pendapatan : number = 100000;

  receiverDataFromChildren: string = '';

  handleClick(event: string) {
    this.receiverDataFromChildren = event;
  }


}
