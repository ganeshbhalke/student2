import { NgFor } from '@angular/common';
import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { StudentService } from '../../service/student.service';
import { UidServiceService } from '../../service/uid-service.service';
import { SnackbarService } from '../../service/snackbar.service';
import { Istudent } from '../../modules/std';

@Component({
  selector: 'app-std-from',
  templateUrl: './std-from.component.html',
  styleUrls: ['./std-from.component.scss']
})
export class StdFromComponent implements OnInit {

isInEditMode:boolean=false
@ViewChild('stdForm')stdForm!:NgForm


private Snack=inject(SnackbarService)
private gn=inject(StudentService)
private id=inject(UidServiceService);
  editobj!: string;

  // editId!: string;
  constructor() { }

  ngOnInit(): void {

    this.gn.editstd$.subscribe((res:Istudent)=>{
      this.isInEditMode=true
      this.editobj=res.stdId

      this.stdForm.setValue({
        name:res.name,
        email:res.email,
        course:res.course,
        price:res.price,
        contact:res.contact
      })

      
    })
  }



  onSubmit(){
 if(!this.stdForm){
  return
 }

 if(this.stdForm.valid){

  const formvalue= this.stdForm.value;

  let newobj={
    name:formvalue.name,
    email:formvalue.email,
    course:formvalue.course,
    price:formvalue.price,
    contact:formvalue.contact,
    stdId:this.id.uuid()
  }

  this.gn.createPost(newobj)
  console.log(newobj);
  this.Snack.openSnackBar(`The New Studnet With Id ${newobj.stdId} Added Successfully!!!`)
  this.stdForm.reset()

  
 }

  }


  onUpdate(){
    if(!this.stdForm.valid)return;

    const updateobj={
      ...this.stdForm.value,
      stdId:this.editobj
      
    }
    this.gn.UpdatePost(updateobj);
    console.log(updateobj);
    this.Snack.openSnackBar(`The Student with Id ${updateobj.stdId} Updated Successfully!!`)
    this.isInEditMode=false
    this.stdForm.reset()
    
  }

}
