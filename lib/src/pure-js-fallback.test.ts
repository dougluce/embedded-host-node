// Copyright 2025 Google LLC. Use of this source code is governed by an
// MIT-style license that can be found in the LICENSE file or at
// https://opensource.org/licenses/MIT.

import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

// Simulate a platform without an embedded Dart Sass executable (e.g. FreeBSD)
// so the pure JS `sass` fallback is exercised.
jest.mock('./compiler-path', () => ({
  ...jest.requireActual('./compiler-path'),
  embeddedCompilerAvailable: false,
}));

import {
  compile,
  compileAsync,
  compileString,
  compileStringAsync,
} from './compile';
import {initAsyncCompiler} from './compiler/async';
import {initCompiler} from './compiler/sync';

const expectedCss = 'a {\n  b: c;\n}';

describe('without an embedded compiler', () => {
  it('compileString compiles with pure JS sass', () => {
    expect(compileString('a {b: c}').css).toBe(expectedCss);
  });

  it('compileStringAsync compiles with pure JS sass', async () => {
    expect((await compileStringAsync('a {b: c}')).css).toBe(expectedCss);
  });

  it('compile and compileAsync compile files with pure JS sass', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pure-js-fallback-'));
    try {
      const file = path.join(dir, 'style.scss');
      fs.writeFileSync(file, 'a {b: c}');
      expect(compile(file).css).toBe(expectedCss);
      expect((await compileAsync(file)).css).toBe(expectedCss);
    } finally {
      fs.rmSync(dir, {recursive: true, force: true});
    }
  });

  it('rejects initCompiler and initAsyncCompiler with a clear error', async () => {
    expect(() => initCompiler()).toThrow(/embedded Dart Sass executable/);
    await expect(initAsyncCompiler()).rejects.toThrow(
      /embedded Dart Sass executable/,
    );
  });
});
