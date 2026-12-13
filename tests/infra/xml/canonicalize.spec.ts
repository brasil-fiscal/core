import { describe, it } from 'node:test';
import assert from 'node:assert';
import { canonicalize } from '@core/infra/xml/canonicalize';

describe('canonicalize', () => {
  it('should remove XML declaration', () => {
    const xml = '<?xml version="1.0" encoding="UTF-8"?><root><child/></root>';
    const result = canonicalize(xml);
    assert.strictEqual(result, '<root><child></child></root>');
  });

  it('should remove whitespace between tags', () => {
    const xml = '<root>  <child>  </child>  </root>';
    const result = canonicalize(xml);
    assert.strictEqual(result, '<root><child></child></root>');
  });

  it('should remove carriage returns', () => {
    const xml = '<root>\r\n<child/>\r\n</root>';
    const result = canonicalize(xml);
    assert.strictEqual(result, '<root><child></child></root>');
  });

  it('should expand self-closing tags', () => {
    const xml = '<root><child/></root>';
    const result = canonicalize(xml);
    assert.strictEqual(result, '<root><child></child></root>');
  });

  it('should sort attributes alphabetically with xmlns first', () => {
    const xml = '<root versao="4.00" xmlns="http://example.com" Id="NFe123"><child/></root>';
    const result = canonicalize(xml);
    assert.strictEqual(
      result,
      '<root xmlns="http://example.com" Id="NFe123" versao="4.00"><child></child></root>'
    );
  });

  it('should trim leading and trailing whitespace', () => {
    const xml = '  <root><child/></root>  ';
    const result = canonicalize(xml);
    assert.strictEqual(result, '<root><child></child></root>');
  });

  it('should handle NFe infNFe element correctly', () => {
    const xml =
      '<?xml version="1.0" encoding="UTF-8"?>' +
      '<NFe xmlns="http://www.portalfiscal.inf.br/nfe">' +
      '<infNFe versao="4.00" Id="NFe12345678901234567890123456789012345678901234">' +
      '<ide><cUF>51</cUF></ide>' +
      '</infNFe>' +
      '</NFe>';

    const result = canonicalize(xml);
    assert.ok(!result.includes('<?xml'));
    assert.ok(result.startsWith('<NFe'));
  });

  it('should drop whitespace before > and /> (XML assinado por terceiros)', () => {
    const xml =
      '<SignedInfo xmlns="http://www.w3.org/2000/09/xmldsig#">' +
      '<CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315" />' +
      '<Reference URI="#NFe1" ><DigestValue>abc</DigestValue></Reference></SignedInfo>';
    assert.strictEqual(
      canonicalize(xml),
      '<SignedInfo xmlns="http://www.w3.org/2000/09/xmldsig#">' +
        '<CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315">' +
        '</CanonicalizationMethod><Reference URI="#NFe1"><DigestValue>abc</DigestValue></Reference>' +
        '</SignedInfo>'
    );
  });
});
