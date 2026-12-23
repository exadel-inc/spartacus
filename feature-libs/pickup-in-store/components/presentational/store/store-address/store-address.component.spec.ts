import { Component, Input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  CxDatePipe,
  MockDatePipe,
  MockTranslatePipe,
  PointOfService,
  TranslatePipe,
} from '@spartacus/core';
import { StoreAddressComponent } from './store-address.component';

describe('StoreAddressComponent', () => {
  let component: StoreAddressComponent;
  let fixture: ComponentFixture<StoreAddressComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreAddressComponent],
    })
      .overrideComponent(StoreAddressComponent, {
        remove: {
          imports: [TranslatePipe, CxDatePipe],
        },
        add: {
          imports: [MockTranslatePipe, MockDatePipe],
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StoreAddressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });

  it('should render the region name', () => {
    component.storeDetails = {
      address: { region: { isocode: 'US-NY', name: 'New York' } },
    };
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges();

    const text = fixture.nativeElement.querySelector(
      '.cx-store-full-address'
    ).textContent;
    expect(text).toContain('New York');
    expect(text).not.toContain('[object Object]');
  });
});

/**
 * This is a stub of the StoreAddressComponent with the same inputs
 * for the purposes of testing the components that wrap it.
 */
@Component({
  selector: 'cx-store-address',
  template: '',
})
export class StoreAddressStubComponent {
  @Input() storeDetails: PointOfService;
}
