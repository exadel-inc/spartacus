import { TestBed } from '@angular/core/testing';
import { DefaultConfig, OccConfig } from '@spartacus/core';
import { TextfieldConfiguratorOccModule } from './textfield-configurator-occ.module';

describe('TextfieldConfiguratorOccModule', () => {
  it('should provide OCC endpoints as default config, so that customer config takes precedence', () => {
    TestBed.configureTestingModule({
      imports: [TextfieldConfiguratorOccModule],
    });

    const defaultConfig = TestBed.inject(DefaultConfig) as OccConfig;
    expect(
      defaultConfig.backend?.occ?.endpoints?.createTextfieldConfiguration
    ).toBe('products/${productCode}/configurator/textfield');
  });
});
