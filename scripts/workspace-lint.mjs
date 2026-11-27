import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const workspaceRoot = fileURLToPath(new URL('../', import.meta.url));

export default {
  meta: { name: 'workspace' },
  rules: {
    'no-relative-package-escape': {
      meta: { schema: [] },
      create(context) {
        const filename = context.filename;
        const [area, name] = relative(workspaceRoot, filename).split(sep);
        if ((area !== 'apps' && area !== 'packages') || !name) return {};

        const packageRoot = resolve(workspaceRoot, area, name);
        function check(source) {
          const specifier = source?.value;
          if (typeof specifier !== 'string') return;

          if (
            area === 'packages' &&
            name === 'ui' &&
            /^@home\/(web|convex)(\/|$)/.test(specifier)
          ) {
            context.report({
              node: source,
              message: 'The UI package must be independent of the host and backend.',
            });
          }

          if (!/^\.{1,2}[/\\]/.test(specifier)) return;

          const target = relative(packageRoot, resolve(dirname(filename), specifier));
          if (target === '..' || target.startsWith(`..${sep}`) || isAbsolute(target)) {
            context.report({
              node: source,
              message:
                'Use the workspace package public exports instead of a relative import outside this package.',
            });
          }
        }

        return {
          ImportDeclaration: (node) => check(node.source),
          ExportNamedDeclaration: (node) => check(node.source),
          ExportAllDeclaration: (node) => check(node.source),
          ImportExpression: (node) => check(node.source),
          TSImportType: (node) => check(node.source),
        };
      },
    },
  },
};
