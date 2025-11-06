import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoTextinputComponent } from './wijmo-textinput.component';

describe('WijmoTextinputComponent', () => {
  let component: WijmoTextinputComponent;
  let fixture: ComponentFixture<WijmoTextinputComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoTextinputComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoTextinputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
