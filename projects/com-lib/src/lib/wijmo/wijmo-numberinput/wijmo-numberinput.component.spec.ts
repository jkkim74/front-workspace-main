import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoNumberinputComponent } from './wijmo-numberinput.component';

describe('WijmoNumberinputComponent', () => {
  let component: WijmoNumberinputComponent;
  let fixture: ComponentFixture<WijmoNumberinputComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoNumberinputComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoNumberinputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
