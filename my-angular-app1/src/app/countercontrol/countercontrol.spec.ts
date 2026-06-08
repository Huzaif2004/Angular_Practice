import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Countercontrol } from './countercontrol';

describe('Countercontrol', () => {
  let component: Countercontrol;
  let fixture: ComponentFixture<Countercontrol>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Countercontrol]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Countercontrol);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
