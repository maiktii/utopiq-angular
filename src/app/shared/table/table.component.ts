import { Component, Input } from '@angular/core';
import { Creditur } from '../interface/creditur';
import { InputComponent } from '../input/input.component';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'shared-table',
  standalone: true,
  imports: [InputComponent, 
    CommonModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent {
  // @Input()  name : string = '';
  // @Input()  age : number = 0;
  // @Input()  job : string = '';
  // @Input() dp : number = 0;
  // @Input()hargaMotor : number = 0;
  // @Input() pendapatan : number = 0;

  receiverDataFromInput: Creditur[] = [
      { name: "Andi", age: 25, job: "Karyawan", dp: 6000000, hargaMotor: 18000000, pendapatan: 3000000 },
      { name: "Budi", age: 19, job: "Pelajar", dp: 4000000, hargaMotor: 16000000, pendapatan: 5000000 },
      { name: "Citra", age: 33, job: "Wiraswasta", dp: 8000000, hargaMotor: 20000000, pendapatan: 2000000 }
  ];

  handleInput(event: Creditur) {
    this.receiverDataFromInput.push(event);
    console.log(this.receiverDataFromInput)
  }

  get filteredData(): Creditur[] {
    return this.receiverDataFromInput.filter(item => 
      item.age >= 21 && item.age <= 55 && item.pendapatan >= 3000000
    );
  }
}
