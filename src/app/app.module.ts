import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StdGaneshComponent } from './shared/component/std-ganesh/std-ganesh.component';
import { StdFromComponent } from './shared/component/std-from/std-from.component';
import { StdTableComponent } from './shared/component/std-table/std-table.component';
import {MatButtonModule} from '@angular/material/button'
import {MatSnackBarModule} from '@angular/material/snack-bar'
import {MatIconModule} from '@angular/material/icon'
import {FormsModule} from '@angular/forms'

@NgModule({
  declarations: [
    AppComponent,
    StdGaneshComponent,
    StdFromComponent,
    StdTableComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
