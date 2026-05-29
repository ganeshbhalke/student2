import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UidServiceService {

  constructor() { }


  uuid(){
    return Date.now().toString()
  }
}
