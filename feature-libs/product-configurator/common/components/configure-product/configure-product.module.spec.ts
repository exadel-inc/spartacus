import { TestBed } from '@angular/core/testing';
import { CmsConfig, DefaultConfig } from '@spartacus/core';
import { ConfigureProductComponent } from './configure-product.component';
import { ConfigureProductModule } from './configure-product.module';

describe('ConfigureProductModule', () => {
  it('should provide CMS mapping as default config, so that customer config takes precedence', () => {
    TestBed.configureTestingModule({ imports: [ConfigureProductModule] });

    const defaultConfig = TestBed.inject(DefaultConfig) as CmsConfig;
    expect(
      defaultConfig.cmsComponents?.ConfigureProductComponent?.component
    ).toBe(ConfigureProductComponent);
  });
});
