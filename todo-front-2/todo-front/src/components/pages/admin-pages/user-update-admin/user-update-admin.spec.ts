import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserUpdateAdmin } from './user-update-admin';

describe('UserUpdateAdmin', () => {
  let component: UserUpdateAdmin;
  let fixture: ComponentFixture<UserUpdateAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserUpdateAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserUpdateAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
