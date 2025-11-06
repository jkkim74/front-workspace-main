import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Error404ArpComponent } from './error-404-arp.component';

describe('Error404ArpComponent', () => {
  let component: Error404ArpComponent;
  let fixture: ComponentFixture<Error404ArpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Error404ArpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Error404ArpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
