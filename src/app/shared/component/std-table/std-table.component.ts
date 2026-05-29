import { Component, inject, OnInit } from '@angular/core';
import { Istudent } from '../../modules/std';
import { StudentService } from '../../service/student.service';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {


  stdArr:Array<Istudent>=[]

  private _service=inject(StudentService)
  constructor() { }

  ngOnInit(): void {

    this._service.featchAllStd().subscribe({
    next: res => {
      this.stdArr = res
    },

    error:err => {
      err = "somthing went wrong fetchthing data"
    }

  })
  }



  onEdit(std:Istudent){
    this._service.editstd$.next(std)
  }

  onRemove(std:Istudent){
    this._service.Delete(std)
    console.log(std);
    
  }

}
