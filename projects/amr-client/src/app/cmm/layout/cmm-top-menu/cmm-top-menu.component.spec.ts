import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmTopMenuComponent } from './cmm-top-menu.component';
import { HttpClientModule } from '@angular/common/http';

describe('CmmTopMenuComponent', () => {
  let component: CmmTopMenuComponent;
  let fixture: ComponentFixture<CmmTopMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
        // ToastrModule.forRoot(),
        // TranslateModule.forRoot()
      ],
      declarations: [ CmmTopMenuComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmmTopMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
