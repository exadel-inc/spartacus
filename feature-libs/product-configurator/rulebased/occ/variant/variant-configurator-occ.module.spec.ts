import { TestBed } from '@angular/core/testing';
import { DefaultConfig, OccConfig } from '@spartacus/core';
import { VariantConfiguratorOccModule } from './variant-configurator-occ.module';

describe('VariantConfiguratorOccModule', () => {
  it('should provide OCC endpoints as default config, so that customer config takes precedence', () => {
    TestBed.configureTestingModule({
      imports: [VariantConfiguratorOccModule],
    });

    const defaultConfig = TestBed.inject(DefaultConfig) as OccConfig;
    expect(
      defaultConfig.backend?.occ?.endpoints?.readVariantConfiguration
    ).toBe('ccpconfigurator/${configId}');
  });
});
