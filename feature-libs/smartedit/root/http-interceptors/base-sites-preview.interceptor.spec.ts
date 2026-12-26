import {
  HTTP_INTERCEPTORS,
  HttpClient,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { OccEndpointsService } from '@spartacus/core';
import { SmartEditLauncherService } from '../services/smart-edit-launcher.service';
import { BaseSitesPreviewInterceptor } from './base-sites-preview.interceptor';

const baseSitesEndpoint = 'basesites?fields=baseSites(uid,theme)';
const baseSitesUrl = `https://localhost:9002/occ/v2/${baseSitesEndpoint}`;

class MockOccEndpointsService implements Partial<OccEndpointsService> {
  getRawEndpointValue(endpoint: string): string {
    return endpoint === 'baseSites' ? baseSitesEndpoint : 'some-endpoint';
  }
}

describe('BaseSitesPreviewInterceptor', () => {
  let httpMock: HttpTestingController;
  let http: HttpClient;
  let launcherService: SmartEditLauncherService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: SmartEditLauncherService,
          useValue: { isLaunchedInSmartEdit: vi.fn() },
        },
        { provide: OccEndpointsService, useClass: MockOccEndpointsService },
        {
          provide: HTTP_INTERCEPTORS,
          useClass: BaseSitesPreviewInterceptor,
          multi: true,
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    });

    httpMock = TestBed.inject(HttpTestingController);
    http = TestBed.inject(HttpClient);
    launcherService = TestBed.inject(SmartEditLauncherService);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should add preview fields to base sites request when launched in SmartEdit', () => {
    vi.mocked(launcherService.isLaunchedInSmartEdit).mockReturnValue(true);

    http.get(baseSitesUrl).subscribe();

    httpMock
      .expectOne(
        'https://localhost:9002/occ/v2/basesites?fields=baseSites(defaultPreviewCatalogId,defaultPreviewCategoryCode,defaultPreviewProductCode,uid,theme)'
      )
      .flush({});
  });

  it('should not add preview fields to base sites request when not launched in SmartEdit', () => {
    vi.mocked(launcherService.isLaunchedInSmartEdit).mockReturnValue(false);

    http.get(baseSitesUrl).subscribe();

    httpMock.expectOne(baseSitesUrl).flush({});
  });

  it('should not change other requests', () => {
    vi.mocked(launcherService.isLaunchedInSmartEdit).mockReturnValue(true);

    http.get('/products/123?fields=baseSites(uid)').subscribe();

    httpMock.expectOne('/products/123?fields=baseSites(uid)').flush({});
    expect(launcherService.isLaunchedInSmartEdit).not.toHaveBeenCalled();
  });
});
