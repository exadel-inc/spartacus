import { TestBed } from '@angular/core/testing';
import { CmsConfig, ConfigModule } from '@spartacus/core';
import { ProductSummaryModule } from './product-summary.module';

describe('ProductSummaryModule', () => {
  it('should provide i18n keys in cms mapping to preload translations', () => {
    TestBed.configureTestingModule({
      imports: [ConfigModule.forRoot(), ProductSummaryModule],
    });

    const config = TestBed.inject(CmsConfig);

    expect(config.cmsComponents?.ProductSummaryComponent?.i18nKeys).toEqual([
      'productSummary',
    ]);
  });
});
