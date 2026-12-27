import ts from 'typescript';

const body =
  /^src\/content\/(?:(?:pl|uk|pt-BR)\/)?(?:features|guides)\/(?!(?:AiCoach|About|Calculator)\.astro$)[A-Z][A-Za-z0-9]+\.astro$/;
const catalog =
  /^src\/(?:data|i18n\/locales\/(?:pl|uk|pt-BR))\/pages\/(?:guides|features)\.ts$/;
const editorial =
  /^(?:binds|guides|lineups|tactics|setups)\/(?:[a-z0-9-]+\/)?$/;
const prose =
  /<\/?(?:p|strong|em|b|i|ul|ol|li|code|h[2-4])>|<h[2-4] id="[a-z][a-z0-9-]*">|<a href="(?:\/(?:[a-z0-9-]+\/)+(?:#[a-z0-9-]+)?|#[a-z0-9-]+)">|<\/a>|<span class="accent">|<\/span>/g;

function parse(name, source) {
  const tree = ts.createSourceFile(name, source, ts.ScriptTarget.Latest, true);
  if (tree.parseDiagnostics.length) throw new Error('Unrecognized syntax');
  return tree;
}

// Restrict Astro edits to the static JSX subset. Keep frontmatter, components,
// attributes, directives and expressions byte-identical, in the same order.
function template(source) {
  const header = source.match(/^---\n[\s\S]*?\n---\n/)?.[0] ?? '';
  const content = source.slice(header.length);
  if (content.includes('---')) throw new Error('Ambiguous frontmatter');
  const wrapped = '<>' + content + '</>';
  const tree = parse('article.tsx', wrapped);
  const root = tree.statements[0]?.expression;
  if (!root || !ts.isJsxFragment(root) || root.end !== wrapped.length)
    throw new Error('Expected an article body');
  const kept = [header];
  function visit(node) {
    if (ts.isJsxText(node)) return;
    if (
      ts.isJsxElement(node) &&
      !/^(script|style|textarea|title)$/i.test(
        node.openingElement.tagName.getText(),
      )
    ) {
      visit(node.openingElement);
      node.children.forEach(visit);
      visit(node.closingElement);
      return;
    }
    const raw = node.getText();
    if (
      !(ts.isJsxOpeningElement(node) || ts.isJsxClosingElement(node)) ||
      raw.replace(prose, '')
    )
      kept.push(raw);
  }
  root.children.forEach(visit);
  return kept;
}

function copy(value) {
  return (
    ts.isStringLiteral(value) && !/[<>]/.test(value.text.replace(prose, ''))
  );
}

// A catalog is executable TypeScript. Compare the original source around
// each page and keep all fields except explicitly editable string literals.
function metadata(source) {
  const tree = parse('pages.ts', source);
  const kept = [];
  let offset = 0;
  function visit(node) {
    if (!ts.isObjectLiteralExpression(node))
      return ts.forEachChild(node, visit);
    const fields = new Map(
      node.properties
        .filter(ts.isPropertyAssignment)
        .map((p) => [p.name.getText(), p.initializer]),
    );
    const key =
      fields.get('slug') ??
      (ts.isPropertyAssignment(node.parent) ? node.parent.name : null);
    if (!key || !ts.isStringLiteral(key) || !editorial.test(key.text))
      return ts.forEachChild(node, visit);
    if (fields.size !== node.properties.length)
      throw new Error('Nonliteral field');
    kept.push(source.slice(offset, node.getStart()));
    const first = fields.get('published') ?? fields.get('updated');
    if (first) kept.push([first.getText(), fields.has('updated')]);
    for (const [name, value] of fields) {
      if (
        ['updated', 'published'].includes(name) &&
        ts.isStringLiteral(value) &&
        /^\d{4}-\d\d-\d\d$/.test(value.text)
      )
        continue;
      if (['title', 'description', 'h1', 'lead'].includes(name) && copy(value))
        kept.push([name]);
      else if (
        name === 'faq' &&
        ts.isArrayLiteralExpression(value) &&
        value.elements.every(
          (pair) =>
            ts.isArrayLiteralExpression(pair) &&
            pair.elements.length === 2 &&
            pair.elements.every(copy),
        )
      )
        kept.push([name, value.elements.length]);
      else kept.push([name, value.getText()]);
    }
    offset = node.end;
  }
  visit(tree);
  kept.push(source.slice(offset));
  return kept;
}

export function safeArticle(path, before, after) {
  if (!before?.trim() || !after?.trim() || before === after) return false;
  const compare = body.test(path)
    ? template
    : catalog.test(path)
      ? metadata
      : null;
  if (!compare) return false;
  try {
    return JSON.stringify(compare(before)) === JSON.stringify(compare(after));
  } catch {
    return false;
  }
}
