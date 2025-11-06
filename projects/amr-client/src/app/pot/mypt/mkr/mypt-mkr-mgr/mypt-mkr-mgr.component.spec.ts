import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyptMkrMgrComponent } from './mypt-mkr-mgr.component';

describe('MyptMkrMgrComponent', () => {
  let component: MyptMkrMgrComponent;
  let fixture: ComponentFixture<MyptMkrMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MyptMkrMgrComponent]
    });
    fixture = TestBed.createComponent(MyptMkrMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
