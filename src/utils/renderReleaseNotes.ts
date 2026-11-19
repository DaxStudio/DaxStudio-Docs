import {Marked} from 'marked';

const releaseNotes = new Marked({
  extensions: [{
    name: 'githubIssue',
    level: 'inline',
    start(src) {
      return src.search(/#\d+\b|<?<Issue\s+id=/i);
    },
    tokenizer(src) {
      if (this.lexer.state.inLink) return;

      const match = /^(?:#(\d+)\b|<?<Issue\s+id=["'](\d+)["']\s*\/>)/i.exec(src);
      if (!match) return;

      const number = match[1] || match[2];
      const text = `#${number}`;
      return {
        type: 'link',
        raw: match[0],
        href: `https://github.com/daxstudio/daxstudio/issues/${number}`,
        text,
        tokens: [{type: 'text', raw: text, text}],
      };
    },
  }],
  renderer: {
    html({text}) {
      // Release notes contain literal placeholders such as <unknown>, not HTML.
      return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    },
  },
});

export default function renderReleaseNotes(markdown: string): string {
  return releaseNotes.parse(markdown, {async: false});
}
