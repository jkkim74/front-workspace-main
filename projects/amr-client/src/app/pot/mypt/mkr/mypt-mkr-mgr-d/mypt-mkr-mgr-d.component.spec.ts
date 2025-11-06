import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyptMkrMgrDComponent } from './mypt-mkr-mgr-d.component';

describe('MyptMkrMgrDComponent', () => {
  let component: MyptMkrMgrDComponent;
  let fixture: ComponentFixture<MyptMkrMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MyptMkrMgrDComponent]
    });
    fixture = TestBed.createComponent(MyptMkrMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
