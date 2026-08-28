import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dettaglioprodotto } from './dettaglioprodotto';

describe('Dettaglioprodotto', () => {
  let component: Dettaglioprodotto;
  let fixture: ComponentFixture<Dettaglioprodotto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dettaglioprodotto],
    }).compileComponents();

    fixture = TestBed.createComponent(Dettaglioprodotto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
