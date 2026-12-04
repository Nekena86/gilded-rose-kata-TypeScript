export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';

  private static readonly MAX_QUALITY = 50;
  private static readonly MIN_QUALITY = 0;
  private static readonly SELL_IN_THRESHOLD = 11;
  private static readonly SELL_IN_NEAR_CONCERT = 6;
  private static readonly EXPIRED = 0;

  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Array<Item> {
    for (const item of this.items) {
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    if (item.name === GildedRose.SULFURAS) {
      return;
    }

    if (item.name === GildedRose.AGED_BRIE) {
      this.updateAgedBrie(item);
      return;
    }

    if (item.name === GildedRose.BACKSTAGE_PASSES) {
      this.updateBackstagePass(item);
      return;
    }

    this.updateNormalItem(item);
  }

  private updateNormalItem(item: Item): void {
    this.decreaseQuality(item);
    item.sellIn -= 1;

    if (item.sellIn < GildedRose.EXPIRED) {
      this.decreaseQuality(item);
    }
  }

  private updateAgedBrie(item: Item): void {
    this.increaseQuality(item);
    item.sellIn -= 1;

    if (item.sellIn < GildedRose.EXPIRED) {
      this.increaseQuality(item);
    }
  }

  private updateBackstagePass(item: Item): void {
    this.increaseQuality(item);

    if (item.sellIn < GildedRose.SELL_IN_THRESHOLD) {
      this.increaseQuality(item);
    }

    if (item.sellIn < GildedRose.SELL_IN_NEAR_CONCERT) {
      this.increaseQuality(item);
    }

    item.sellIn -= 1;

    if (item.sellIn < GildedRose.EXPIRED) {
      item.quality = GildedRose.MIN_QUALITY;
    }
  }

  private increaseQuality(item: Item): void {
    if (item.quality < GildedRose.MAX_QUALITY) {
      item.quality += 1;
    }
  }

  private decreaseQuality(item: Item): void {
    if (item.quality > GildedRose.MIN_QUALITY) {
      item.quality -= 1;
    }
  }
}
