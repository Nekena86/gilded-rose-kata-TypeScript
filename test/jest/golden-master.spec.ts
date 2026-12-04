import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose golden master', () => {
  it('preserves 3690 item scenarios over three days', () => {
    const itemNames = [
      '+5 Dexterity Vest',
      'Aged Brie',
      'Elixir of the Mongoose',
      'Sulfuras, Hand of Ragnaros',
      'Backstage passes to a TAFKAL80ETC concert',
      'Conjured Mana Cake',
      'foo',
      'aged brie',
      'Backstage passes to a TAFKAL80ETC concert ',
      'Sulfuras, Hand of Ragnaros ',
    ];
    const sellInValues: number[] = [];
    for (let sellIn = -20; sellIn <= 20; sellIn++) {
      sellInValues.push(sellIn);
    }
    const qualityValues = [0, 1, 2, 48, 49, 50, 51, 80, 100];
    const scenarios: Array<{ name: string; sellIn: number; quality: number }> =
      [];
    itemNames.forEach((name) => {
      sellInValues.forEach((sellIn) => {
        qualityValues.forEach((quality) => {
          scenarios.push({ name, sellIn, quality });
        });
      });
    });
    const items = scenarios.map(
      ({ name, sellIn, quality }) => new Item(name, sellIn, quality)
    );
    const gildedRose = new GildedRose(items);
    const results: Array<
      [string, number, number, Array<[number, number]>]
    > = scenarios.map(({ name, sellIn, quality }) => [
      name,
      sellIn,
      quality,
      [],
    ]);

    expect(scenarios).toHaveLength(3690);

    for (let day = 0; day < 3; day++) {
      gildedRose.updateQuality();
      items.forEach((item, index) => {
        results[index][3].push([item.sellIn, item.quality]);
      });
    }

    expect(results).toMatchSnapshot('3690 item scenarios over three days');
  });
});
