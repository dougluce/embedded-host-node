// Copyright 2020 Google Inc. Use of this source code is governed by an
// MIT-style license that can be found in the LICENSE file or at
// https://opensource.org/licenses/MIT.

import {embeddedCompilerAvailable} from './compiler-path';
import {initAsyncCompiler} from './compiler/async';
import {OptionsWithLegacy, StringOptionsWithLegacy} from './compiler/utils';
import {initCompiler} from './compiler/sync';
import {pureJsSass} from './pure-js-sass';
import {CompileResult} from './vendor/sass';

export {NodePackageImporter} from './importer-registry';

export function compile(
  path: string,
  options?: OptionsWithLegacy<'sync'>,
): CompileResult {
  if (!embeddedCompilerAvailable)
    return pureJsSass().compile(path, options as never);
  const compiler = initCompiler();
  try {
    return compiler.compile(path, options);
  } finally {
    compiler.dispose();
  }
}

export function compileString(
  source: string,
  options?: StringOptionsWithLegacy<'sync'>,
): CompileResult {
  if (!embeddedCompilerAvailable)
    return pureJsSass().compileString(source, options as never);
  const compiler = initCompiler();
  try {
    return compiler.compileString(source, options);
  } finally {
    compiler.dispose();
  }
}

export async function compileAsync(
  path: string,
  options?: OptionsWithLegacy<'async'>,
): Promise<CompileResult> {
  if (!embeddedCompilerAvailable)
    return pureJsSass().compileAsync(path, options as never);
  const compiler = await initAsyncCompiler();
  try {
    return await compiler.compileAsync(path, options);
  } finally {
    await compiler.dispose();
  }
}

export async function compileStringAsync(
  source: string,
  options?: StringOptionsWithLegacy<'async'>,
): Promise<CompileResult> {
  if (!embeddedCompilerAvailable)
    return pureJsSass().compileStringAsync(source, options as never);
  const compiler = await initAsyncCompiler();
  try {
    return await compiler.compileStringAsync(source, options);
  } finally {
    await compiler.dispose();
  }
}
