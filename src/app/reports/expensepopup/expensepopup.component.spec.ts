import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpensepopupComponent } from './expensepopup.component';

describe('ExpensepopupComponent', () => {
  let component: ExpensepopupComponent;
  let fixture: ComponentFixture<ExpensepopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExpensepopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpensepopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
