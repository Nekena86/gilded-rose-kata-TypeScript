import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose updateQuality', () => {
  const updatedItem = (name: string, sellIn: number, quality: number) => {
    const [item] = new GildedRose([new Item(name, sellIn, quality)]).updateQuality();
    return item;
  };

  describe('normal items', () => {
    it('decreases quality and sellIn before the sell-by date', () => {
      expect(updatedItem('foo', 10, 20)).toMatchObject({ sellIn: 9, quality: 19 });
    });

    it('decreases quality twice after the sell-by date', () => {
      expect(updatedItem('foo', 0, 20)).toMatchObject({ sellIn: -1, quality: 18 });
    });
  });

  describe('Conjured items', () => {
    it('decreases quality twice as fast before the sell-by date', () => {
      expect(updatedItem('Conjured Mana Cake', 10, 20)).toMatchObject({
        sellIn: 9,
        quality: 18,
      });
    });

    it('decreases quality four times after the sell-by date', () => {
      expect(updatedItem('Conjured Mana Cake', 0, 20)).toMatchObject({
        sellIn: -1,
        quality: 16,
      });
    });

    it('does not let quality become negative', () => {
      expect(updatedItem('Conjured Mana Cake', 0, 1)).toMatchObject({
        sellIn: -1,
        quality: 0,
      });
    });
  });

  describe('Aged Brie', () => {
    it('increases quality and decreases sellIn before the sell-by date', () => {
      expect(updatedItem('Aged Brie', 1, 10)).toMatchObject({ sellIn: 0, quality: 11 });
    });

    it('increases quality twice after the sell-by date', () => {
      expect(updatedItem('Aged Brie', 0, 10)).toMatchObject({ sellIn: -1, quality: 12 });
    });

    it('does not increase quality above 50', () => {
      expect(updatedItem('Aged Brie', 0, 49)).toMatchObject({ sellIn: -1, quality: 50 });
    });
  });

  describe('Sulfuras', () => {
    it('does not change sellIn or quality', () => {
      expect(updatedItem('Sulfuras, Hand of Ragnaros', 10, 80)).toMatchObject({
        sellIn: 10,
        quality: 80,
      });
    });
  });

  describe('Backstage passes', () => {
    const name = 'Backstage passes to a TAFKAL80ETC concert';

    it('increases quality by 1 when sellIn is 11', () => {
      expect(updatedItem(name, 11, 20)).toMatchObject({ sellIn: 10, quality: 21 });
    });

    it('increases quality by 2 when sellIn is 10', () => {
      expect(updatedItem(name, 10, 20)).toMatchObject({ sellIn: 9, quality: 22 });
    });

    it('increases quality by 3 when sellIn is 5', () => {
      expect(updatedItem(name, 5, 20)).toMatchObject({ sellIn: 4, quality: 23 });
    });

    it('sets quality to 0 after the concert', () => {
      expect(updatedItem(name, 0, 20)).toMatchObject({ sellIn: -1, quality: 0 });
    });

    it('does not increase quality above 50', () => {
      expect(updatedItem(name, 5, 49)).toMatchObject({ sellIn: 4, quality: 50 });
    });
  });
});
