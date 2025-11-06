import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { PotMypt0106002Component } from './pot-mypt0106002.component';

describe('PotMypt0106002Component', () => {
  let component: PotMypt0106002Component;
  let fixture: ComponentFixture<PotMypt0106002Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotMypt0106002Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotMypt0106002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
