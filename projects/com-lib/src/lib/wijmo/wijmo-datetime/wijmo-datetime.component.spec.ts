import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoDatetimeComponent } from './wijmo-datetime.component';

describe('WijmoDatetimeComponent', () => {
  let component: WijmoDatetimeComponent;
  let fixture: ComponentFixture<WijmoDatetimeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoDatetimeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoDatetimeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
