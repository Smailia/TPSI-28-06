import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listaprodotti } from './listaprodotti';

describe('Listaprodotti', () => {
  let component: Listaprodotti;
  let fixture: ComponentFixture<Listaprodotti>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listaprodotti],
    }).compileComponents();

    fixture = TestBed.createComponent(Listaprodotti);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
