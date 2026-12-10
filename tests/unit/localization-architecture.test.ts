import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { builtinModules } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../../', import.meta.url));

function runtimeImports(file: string): string[] {
  const source = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  );
  const imports: string[] = [];
  function visit(node: ts.Node): void {
    if (
      ts.isImportDeclaration(node) &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      const clause = node.importClause;
      const typeOnly =
        (clause && ts.isTypeOnlyImportDeclaration(clause)) ||
        (clause?.namedBindings &&
          ts.isNamedImports(clause.namedBindings) &&
          !clause.name &&
          clause.namedBindings.elements.length > 0 &&
          clause.namedBindings.elements.every((item) => item.isTypeOnly));
      if (!typeOnly) imports.push(node.moduleSpecifier.text);
    } else if (
      ts.isExportDeclaration(node) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier) &&
      !node.isTypeOnly
    ) {
      const typeOnly =
        node.exportClause &&
        ts.isNamedExports(node.exportClause) &&
        node.exportClause.elements.length > 0 &&
        node.exportClause.elements.every((item) => item.isTypeOnly);
      if (!typeOnly) imports.push(node.moduleSpecifier.text);
    } else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    ) {
      imports.push(node.arguments[0].text);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return imports;
}

test('browser enhancements cannot import server route/content catalogs or Node provenance tools', () => {
  const entries = readdirSync(path.join(root, 'src/scripts'))
    .filter((name) => name.endsWith('.ts'))
    .map((name) => path.join(root, 'src/scripts', name));
  const visited = new Set<string>();
  const pending = [...entries];
  const forbidden =
    /^(src\/i18n\/(routing\.ts|pages\.ts|build\/|content\/|locales\/[^/]+\/pages\/)|src\/(content\/|data\/(compatibility\.ts|pages\/|lineups\/|updates\/)))/;
  while (pending.length) {
    const file = pending.pop()!;
    if (visited.has(file)) continue;
    visited.add(file);
    const relative = path.relative(root, file).split(path.sep).join('/');
    assert.ok(
      !forbidden.test(relative),
      `Browser entry reaches server-owned module: ${relative}`,
    );
    if (!/\.(ts|mjs|js)$/.test(file)) continue;
    for (const specifier of runtimeImports(file)) {
      assert.ok(
        !specifier.startsWith('node:') && !builtinModules.includes(specifier),
        `Browser module ${relative} imports ${specifier}`,
      );
      if (!specifier.startsWith('.')) continue;
      const base = path.resolve(path.dirname(file), specifier.split('?')[0]!);
      const resolved = [
        base,
        `${base}.ts`,
        `${base}.mjs`,
        path.join(base, 'index.ts'),
      ].find(
        (candidate) =>
          existsSync(candidate) &&
          statSync(candidate).isFile() &&
          !path.extname(candidate).includes('css') &&
          path.extname(candidate),
      );
      if (resolved) pending.push(resolved);
    }
  }
  assert.ok(visited.has(path.join(root, 'src/i18n/config.ts')));
  assert.ok(visited.has(path.join(root, 'src/i18n/url-context.ts')));
});
