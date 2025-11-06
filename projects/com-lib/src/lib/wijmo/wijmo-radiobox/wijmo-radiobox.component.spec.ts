import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoRadioboxComponent } from './wijmo-radiobox.component';

describe('WijmoRadioboxComponent', () => {
  let component: WijmoRadioboxComponent;
  let fixture: ComponentFixture<WijmoRadioboxComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoRadioboxComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoRadioboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
