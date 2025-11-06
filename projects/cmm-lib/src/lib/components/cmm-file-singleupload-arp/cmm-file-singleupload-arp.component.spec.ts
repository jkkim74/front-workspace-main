import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmFileSingleUploadArpComponent } from './cmm-file-singleupload-arp.component';

describe('CmmFileSingleUploadArpComponent', () => {
  let component: CmmFileSingleUploadArpComponent;
  let fixture: ComponentFixture<CmmFileSingleUploadArpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmFileSingleUploadArpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmFileSingleUploadArpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
