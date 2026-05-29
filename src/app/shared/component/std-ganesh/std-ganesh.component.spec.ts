import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StdGaneshComponent } from './std-ganesh.component';

describe('StdGaneshComponent', () => {
  let component: StdGaneshComponent;
  let fixture: ComponentFixture<StdGaneshComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StdGaneshComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StdGaneshComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
