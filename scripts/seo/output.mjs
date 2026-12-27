import { parse } from 'parse5';

// Compare the rendered surface too. In particular, changes to the links and
// scripts emitted by rich copy must not hide behind a generated file path.
function surface(html) {
  const protectedValues = [];
  const ids = new Set();
  function visit(node) {
    const tag = node.tagName;
    const attrs = Object.fromEntries(
      (node.attrs ?? []).map(({ name, value }) => [name, value]),
    );
    if (attrs.id) ids.add(attrs.id);
    if (
      ['script', 'style', 'form', 'iframe', 'object', 'embed', 'base'].includes(
        tag,
      ) ||
      (tag === 'meta' &&
        (attrs['http-equiv'] || /robots|bot/i.test(attrs.name))) ||
      (tag === 'link' && !['alternate', 'canonical'].includes(attrs.rel))
    ) {
      const code =
        tag === 'script' && attrs.type === 'application/ld+json'
          ? ''
          : node.childNodes?.map((n) => n.value).join('');
      protectedValues.push(JSON.stringify([tag, attrs, code]));
    }
    for (const [key, value] of Object.entries(attrs)) {
      if (
        /^on|^(?:src|srcset|srcdoc|formaction|action|poster|ping)$/i.test(
          key,
        ) ||
        (key === 'href' && tag !== 'link' && !/^(?:#|\/(?![\/\\]))/.test(value))
      )
        protectedValues.push(JSON.stringify([tag, key, value]));
    }
    node.childNodes?.forEach(visit);
  }
  visit(parse(html));
  return { protectedValues, ids };
}

export function safeOutput(before, after, added) {
  const original = surface(before);
  const next = surface(after);
  if (added) {
    // New map pages can omit the video dialog and CDN links of the model page.
    return next.protectedValues.every((value) =>
      original.protectedValues.includes(value),
    );
  }
  return (
    original.protectedValues.join('\n') === next.protectedValues.join('\n') &&
    [...original.ids].every((id) => next.ids.has(id))
  );
}
