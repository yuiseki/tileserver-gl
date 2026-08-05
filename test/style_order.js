import { reorderObjectKeys } from '../src/utils.js';

describe('reorderObjectKeys', function () {
  it('puts the preferred keys first, in the given order', function () {
    // the order styles happen to finish loading in
    const serving = {
      rivers: 1,
      'osm-fiord': 2,
      railways: 3,
      healthcare: 4,
      'osm-carto': 5,
      'osm-liberty': 6,
    };
    // the order they appear in config.json
    const configured = [
      'osm-liberty',
      'osm-carto',
      'osm-bright',
      'osm-fiord',
      'railways',
      'rivers',
      'healthcare',
    ];

    reorderObjectKeys(serving, configured);

    // osm-bright is in the config but failed to load, so it is simply absent
    expect(Object.keys(serving)).to.deep.equal([
      'osm-liberty',
      'osm-carto',
      'osm-fiord',
      'railways',
      'rivers',
      'healthcare',
    ]);
  });

  it('keeps unlisted keys after the preferred ones, in their existing order', function () {
    const serving = { extra_b: 1, listed: 2, extra_a: 3 };

    reorderObjectKeys(serving, ['listed']);

    expect(Object.keys(serving)).to.deep.equal([
      'listed',
      'extra_b',
      'extra_a',
    ]);
  });

  it('mutates in place so existing references stay valid', function () {
    const serving = { b: 1, a: 2 };
    const reference = serving;

    const returned = reorderObjectKeys(serving, ['a', 'b']);

    expect(returned).to.equal(serving);
    expect(Object.keys(reference)).to.deep.equal(['a', 'b']);
  });

  it('preserves the values', function () {
    const serving = { b: { name: 'B' }, a: { name: 'A' } };
    const b = serving.b;

    reorderObjectKeys(serving, ['a', 'b']);

    expect(serving.b).to.equal(b);
    expect(serving.a.name).to.equal('A');
  });

  it('tolerates an empty preferred order', function () {
    const serving = { b: 1, a: 2 };

    reorderObjectKeys(serving, []);

    expect(Object.keys(serving)).to.deep.equal(['b', 'a']);
  });
});
