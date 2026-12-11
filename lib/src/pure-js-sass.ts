// Copyright 2025 Google LLC. Use of this source code is governed by an
// MIT-style license that can be found in the LICENSE file or at
// https://opensource.org/licenses/MIT.

/**
 * Returns the pure JS `sass` package. It's only used when no embedded Dart Sass
 * executable is available, so it's loaded lazily to avoid requiring it
 * otherwise.
 */
export function pureJsSass(): typeof import('./vendor/sass') {
  return require('sass');
}
