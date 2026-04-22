import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Expenseitem } from './expenseitem';

describe('Expenseitem', () => {
  let component: Expenseitem;
  let fixture: ComponentFixture<Expenseitem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Expenseitem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Expenseitem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
