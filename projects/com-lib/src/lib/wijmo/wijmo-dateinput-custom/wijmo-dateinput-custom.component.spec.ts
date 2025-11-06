import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoDateinputCustomComponent } from './wijmo-dateinput-custom.component';

describe('WijmoDateinputComponent', () => {
  let component: WijmoDateinputCustomComponent;
  let fixture: ComponentFixture<WijmoDateinputCustomComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoDateinputCustomComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoDateinputCustomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
