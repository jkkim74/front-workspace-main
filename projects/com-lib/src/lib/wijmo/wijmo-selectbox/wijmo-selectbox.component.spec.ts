import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoSelectboxComponent } from './wijmo-selectbox.component';

describe('WijmoSelectboxComponent', () => {
  let component: WijmoSelectboxComponent;
  let fixture: ComponentFixture<WijmoSelectboxComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoSelectboxComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoSelectboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
