import { Injectable } from "@angular/core";


Injectable({
    providedIn:'root'
})

export interface Istudent{
    name:string;
    email:string;
    contact:number;
    course:string;
    price:number;
    stdId:string;
}