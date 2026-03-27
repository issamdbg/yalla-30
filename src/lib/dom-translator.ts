const dictionary = new Map<string, string>();

export async function translateDOM(targetLang: string) {
  const nodesToTranslate: Text[] = [];

  const collectTextNodes = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const val = node.nodeValue?.trim() || '';

      if (val.length > 1 && /[a-zA-Z\u0600-\u06FF]/.test(val)) {
        nodesToTranslate.push(node as Text);
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;

      if (
        el.tagName !== 'SCRIPT' && 
        el.tagName !== 'STYLE' && 
        !el.hasAttribute('data-no-translate')
      ) {
        for (let i = 0; i < node.childNodes.length; i++) {
          collectTextNodes(node.childNodes[i]);
        }
      }
    }
  };

  collectTextNodes(document.body);

  for (const textNode of nodesToTranslate) {
    const originalText = textNode.nodeValue!.trim();
    const cacheKey = `${originalText}_${targetLang}`;

    try {
      let translated = dictionary.get(cacheKey);

      if (!translated) {
        const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&dt=rm&q=${encodeURIComponent(originalText)}`);
        const data = await res.json();
        if (data && data[0]) {
          translated = data[0].map((x: any) => x[0]).join('');
          dictionary.set(cacheKey, translated as string);
        }
      }

      if (translated) {

        if (textNode.nodeValue?.includes(originalText)) {
          textNode.nodeValue = textNode.nodeValue!.replace(originalText, translated);
        }
      }
    } catch (e) {
      console.error("Translation fail for:", originalText, e);
    }
  }
}
