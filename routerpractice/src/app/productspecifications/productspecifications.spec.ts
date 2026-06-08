import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Productspecifications } from './productspecifications';

describe('Productspecifications', () => {
  let component: Productspecifications;
  let fixture: ComponentFixture<Productspecifications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Productspecifications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Productspecifications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
