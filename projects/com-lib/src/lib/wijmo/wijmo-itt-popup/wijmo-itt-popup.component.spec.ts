import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { WijmoIttPopupComponent } from './wijmo-itt-popup.component';

describe('WijmoIttPopupComponent', () => {
  let component: WijmoIttPopupComponent;
  let fixture: ComponentFixture<WijmoIttPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoIttPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoIttPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
