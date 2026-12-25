/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import semver from 'semver';

const DEPENDENCY_TYPES = [
  'dependencies',
  'devDependencies',
  'peerDependencies',
  'optionalDependencies',
] as const;

type Dependencies = Partial<
  Record<(typeof DEPENDENCY_TYPES)[number], Record<string, string>>
>;

/**
 * Align versions of the dependencies in `packageJson` with the versions
 * declared in the root `package.json` (`dependencies` and `devDependencies`).
 * Dependencies missing in root or declared with a non-semver specifier
 * (e.g. `file:`, git urls) are left untouched.
 *
 * @param rootPackageJson content of the root package.json
 * @param packageJson content of the package.json to align (mutated in place)
 *
 * @returns names of the updated dependencies
 */
export function alignVersions(
  rootPackageJson: Dependencies,
  packageJson: Dependencies
): string[] {
  const rootDeps: Record<string, string> = {
    ...rootPackageJson.dependencies,
    ...rootPackageJson.devDependencies,
  };
  const updated: string[] = [];
  DEPENDENCY_TYPES.forEach((type) => {
    const deps = packageJson[type] ?? {};
    Object.keys(deps).forEach((dep) => {
      const rootVersion = rootDeps[dep];
      if (
        rootVersion !== undefined &&
        deps[dep] !== rootVersion &&
        semver.validRange(deps[dep]) &&
        semver.validRange(rootVersion)
      ) {
        deps[dep] = rootVersion;
        updated.push(dep);
      }
    });
  });
  return updated;
}
