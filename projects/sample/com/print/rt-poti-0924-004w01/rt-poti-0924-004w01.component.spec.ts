import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtPotg0201004s01Component } from '../rt-potg-0201-004s01/rt-potg-0201-004s01.component';


describe('RtPotg0201004s01Component', () => {
  let component: RtPotg0201004s01Component;
  let fixture: ComponentFixture<RtPotg0201004s01Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RtPotg0201004s01Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtPotg0201004s01Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
