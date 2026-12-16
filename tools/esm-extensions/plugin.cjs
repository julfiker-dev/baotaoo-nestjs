/**
 * Nest CLI compiler plugin (registered in nest-cli.json).
 *
 * Source files import without extensions:   import { User } from './models/user.model';
 * Node ESM needs the real file at runtime:  import { User } from './models/user.model.js';
 *
 * This "after" transformer adds `.js` (or `/index.js`) to relative imports in the
 * emitted JavaScript. It runs after Nest's tsconfig-paths hook, so `@/...` aliases
 * are already relative by then. Works for `nest build` and `nest start --watch`.
 */
const { existsSync, statSync } = require('node:fs');
const { dirname, resolve } = require('node:path');
const ts = require('typescript');

const isFile = (path) => existsSync(path) && statSync(path).isFile();

/** Returns the specifier with `.js` added, or undefined to leave it unchanged. */
function addJsExtension(fromFile, specifier) {
  if (!specifier.startsWith('./') && !specifier.startsWith('../')) return;

  const target = resolve(dirname(fromFile), specifier);
  if (isFile(`${target}.ts`)) return `${specifier}.js`;
  if (isFile(resolve(target, 'index.ts'))) return `${specifier}/index.js`;
}

module.exports.after = () => (ctx) => (sourceFile) => {
  const literal = (text) => ts.factory.createStringLiteral(text);

  const visit = (node) => {
    // import ... from './x'   |   export ... from './x'
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      const next = addJsExtension(sourceFile.fileName, node.moduleSpecifier.text);
      if (next) {
        return ts.isImportDeclaration(node)
          ? ts.factory.updateImportDeclaration(
              node,
              node.modifiers,
              node.importClause,
              literal(next),
              node.attributes,
            )
          : ts.factory.updateExportDeclaration(
              node,
              node.modifiers,
              node.isTypeOnly,
              node.exportClause,
              literal(next),
              node.attributes,
            );
      }
    }

    // await import('./x')
    if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    ) {
      const next = addJsExtension(sourceFile.fileName, node.arguments[0].text);
      if (next) {
        return ts.factory.updateCallExpression(node, node.expression, node.typeArguments, [
          literal(next),
          ...node.arguments.slice(1),
        ]);
      }
    }

    return ts.visitEachChild(node, visit, ctx);
  };

  return ts.visitEachChild(sourceFile, visit, ctx);
};
