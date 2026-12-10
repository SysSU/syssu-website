import {
  splitResumeWord,
  type ResumeHyphenationPart,
} from './resumeHyphenation';

function partText(part: string | ResumeHyphenationPart): string {
  return typeof part === 'string' ? part : part.string;
}

describe('splitResumeWord', () => {
  it('keeps normal prose words unhyphenated', () => {
    expect(splitResumeWord('Automation')).to.deep.equal(['Automation']);
    expect(splitResumeWord('telecommunications')).to.deep.equal([
      'telecommunications',
    ]);
    expect(splitResumeWord('')).to.deep.equal(['']);
  });

  it('splits hyphenated prose cleanly without introducing extra hyphens', () => {
    const parts = splitResumeWord('AI-assisted');

    expect(parts).to.deep.equal([
      { string: 'AI-', hyphen: null },
      { string: 'assisted', hyphen: null },
    ]);
  });

  it('splits long sidebar URLs and emails on delimiters without synthetic hyphens', () => {
    const url = 'linkedin.com/in/seldon-stone-b9836546-principal-qa';
    const urlParts = splitResumeWord(url);

    expect(urlParts.map(partText).join('')).to.equal(url);
    expect(urlParts.length).to.be.greaterThan(4);
    for (const part of urlParts) {
      expect(typeof part).to.equal('object');
      if (typeof part !== 'string') {
        expect(part.hyphen).to.equal(null);
        expect(part.string.length).to.be.at.most(20);
      }
    }

    const email = 'vernon.seldon.stone@long-enterprise-domain.example.com';
    const emailParts = splitResumeWord(email);

    expect(emailParts.map(partText).join('')).to.equal(email);
    expect(emailParts.length).to.be.greaterThan(3);
  });

  it('chunks unbroken overlong slugs so they cannot overflow narrow sidebar columns', () => {
    const unbroken =
      'linkedin.com/in/superlongunbrokenusernamewithoutanyhyphensatall';
    const parts = splitResumeWord(unbroken);

    expect(parts.map(partText).join('')).to.equal(unbroken);
    for (const part of parts) {
      expect(partText(part).length).to.be.at.most(16);
    }
  });
});
