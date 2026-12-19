import { readFileSync, statSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { dirname, join, resolve as resolvePath } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import ts from 'typescript';

const ROOT = resolvePath(dirname(fileURLToPath(import.meta.url)), '../..');
const SOURCE_EXTENSIONS = ['.ts', '.tsx', '.mts'];
const CANDIDATES = ['', ...SOURCE_EXTENSIONS, '/index.ts', '/index.tsx'];

const COMPILER_OPTIONS = {
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ES2022,
  jsx: ts.JsxEmit.ReactJSX,
  esModuleInterop: true,
  verbatimModuleSyntax: false,
  isolatedModules: true
};

const PROJECT_URL = `${pathToFileURL(ROOT).href}/`;

const isFile = path => statSync(path, { throwIfNoEntry: false })?.isFile();

const locate = base =>
  CANDIDATES.map(suffix => `${base}${suffix}`).find(isFile);

const resolveNext = (specifier, context, nextResolve) => {
  try {
    return nextResolve(`${specifier}.js`, context);
  } catch (error) {
    if (error?.code !== 'ERR_MODULE_NOT_FOUND') {
      throw error;
    }
    return nextResolve(`${specifier}/index.js`, context);
  }
};

const fileUrl = path => ({ url: pathToFileURL(path).href, shortCircuit: true });

const FACADE = '?esm-facade';

registerHooks({
  resolve(specifier, context, nextResolve) {
    const fromProject =
      context.parentURL?.startsWith(PROJECT_URL) &&
      !context.parentURL.includes('/node_modules/');
    if (
      fromProject &&
      specifier.startsWith('next/') &&
      !specifier.endsWith('.js')
    ) {
      const { url } = resolveNext(specifier, context, nextResolve);
      return { url: `${url}${FACADE}`, shortCircuit: true };
    }
    if (specifier.startsWith('@/')) {
      const file = locate(join(ROOT, 'src', specifier.slice(2)));
      if (file) {
        return fileUrl(file);
      }
    }
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      context.parentURL?.startsWith('file:')
    ) {
      const base = resolvePath(
        dirname(fileURLToPath(context.parentURL)),
        specifier
      );
      const file = locate(base);
      if (file && file !== base) {
        return fileUrl(file);
      }
    }
    try {
      return nextResolve(specifier, context);
    } catch (error) {
      if (
        error?.code === 'ERR_MODULE_NOT_FOUND' &&
        !specifier.startsWith('.') &&
        !specifier.endsWith('.js')
      ) {
        return nextResolve(`${specifier}.js`, context);
      }
      throw error;
    }
  },
  load(url, context, nextLoad) {
    if (url.endsWith(FACADE)) {
      const target = url.slice(0, -FACADE.length);
      return {
        format: 'module',
        source: `import cjs from ${JSON.stringify(target)};\nexport * from ${JSON.stringify(target)};\nexport default cjs?.default ?? cjs;\n`,
        shortCircuit: true
      };
    }
    if (!SOURCE_EXTENSIONS.some(extension => url.endsWith(extension))) {
      return nextLoad(url, context);
    }
    const fileName = fileURLToPath(url);
    const { outputText } = ts.transpileModule(readFileSync(fileName, 'utf8'), {
      compilerOptions: COMPILER_OPTIONS,
      fileName
    });
    return { format: 'module', source: outputText, shortCircuit: true };
  }
});
