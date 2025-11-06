import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RtClri0105015s01Component } from '../rt-clri-0105-015s01/rt-clri-0105-015s01.component';



describe('RtClri0103013s01Component', () => {
  let component: RtClri0105015s01Component;
  let fixture: ComponentFixture<RtClri0105015s01Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RtClri0105015s01Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtClri0105015s01Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
