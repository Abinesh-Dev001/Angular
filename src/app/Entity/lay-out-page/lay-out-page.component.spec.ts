import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayOutPageComponent } from './lay-out-page.component';

describe('LayOutPageComponent', () => {
  let component: LayOutPageComponent;
  let fixture: ComponentFixture<LayOutPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayOutPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayOutPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
