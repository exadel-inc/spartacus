import { describe, expect, it } from 'vitest';
import { alignVersions } from './align-versions';

describe('alignVersions', () => {
  it('should align versions of all dependency types with root package.json', () => {
    const packageJson = {
      dependencies: { rxjs: '^7.0.0', unknown: '^1.0.0' },
      devDependencies: { typescript: '^4.0.0' },
      peerDependencies: { '@angular/core': '^19.0.0' },
      optionalDependencies: { chalk: '^4.0.0' },
    };

    const updated = alignVersions(
      {
        dependencies: { rxjs: '^7.8.1', '@angular/core': '^21.0.0' },
        devDependencies: { typescript: '~5.9.0', chalk: '^4.0.0' },
      },
      packageJson
    );

    expect(updated).toEqual(['rxjs', 'typescript', '@angular/core']);
    expect(packageJson).toEqual({
      dependencies: { rxjs: '^7.8.1', unknown: '^1.0.0' },
      devDependencies: { typescript: '~5.9.0' },
      peerDependencies: { '@angular/core': '^21.0.0' },
      optionalDependencies: { chalk: '^4.0.0' },
    });
  });

  it('should not replace non-semver specifiers', () => {
    const packageJson = { dependencies: { lib: 'file:../lib' } };

    expect(
      alignVersions({ dependencies: { lib: '^1.0.0' } }, packageJson)
    ).toEqual([]);
    expect(packageJson.dependencies.lib).toBe('file:../lib');
  });
});
