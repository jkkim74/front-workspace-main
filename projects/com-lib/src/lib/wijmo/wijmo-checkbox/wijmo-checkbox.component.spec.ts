import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoCheckboxComponent } from './wijmo-checkbox.component';

describe('WijmoCheckboxComponent', () => {
  let component: WijmoCheckboxComponent;
  let fixture: ComponentFixture<WijmoCheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WijmoCheckboxComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoCheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
