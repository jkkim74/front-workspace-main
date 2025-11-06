import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoDateinputComponent } from './wijmo-dateinput.component';

describe('WijmoDateinputComponent', () => {
  let component: WijmoDateinputComponent;
  let fixture: ComponentFixture<WijmoDateinputComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoDateinputComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoDateinputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
