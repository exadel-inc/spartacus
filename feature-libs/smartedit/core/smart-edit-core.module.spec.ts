import { TestBed } from '@angular/core/testing';
import { SmartEditLauncherService } from '@spartacus/smartedit/root';
import { SmartEditCoreModule } from './smart-edit-core.module';
import { SmartEditService } from './services/smart-edit.service';

describe('SmartEditCoreModule', () => {
  const smartEditService = { processCmsPage: vi.fn() };
  const launcherService = { isLaunchedInSmartEdit: vi.fn() };

  beforeEach(() => {
    vi.clearAllMocks();
    TestBed.configureTestingModule({
      imports: [SmartEditCoreModule],
      providers: [
        { provide: SmartEditService, useValue: smartEditService },
        { provide: SmartEditLauncherService, useValue: launcherService },
      ],
    });
  });

  it('should process CMS page when launched in SmartEdit', () => {
    launcherService.isLaunchedInSmartEdit.mockReturnValue(true);
    TestBed.inject(SmartEditCoreModule);
    expect(smartEditService.processCmsPage).toHaveBeenCalled();
  });

  it('should not process CMS page when not launched in SmartEdit', () => {
    launcherService.isLaunchedInSmartEdit.mockReturnValue(false);
    TestBed.inject(SmartEditCoreModule);
    expect(smartEditService.processCmsPage).not.toHaveBeenCalled();
  });
});
