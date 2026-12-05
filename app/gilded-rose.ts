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

interface ItemUpdater {
  update(item: Item): void;
}

abstract class QualityItemUpdater implements ItemUpdater {
  protected static readonly MAX_QUALITY = 50;
  protected static readonly MIN_QUALITY = 0;
  protected static readonly EXPIRED = 0;

  abstract update(item: Item): void;

  protected increaseQuality(item: Item): void {
    if (item.quality < QualityItemUpdater.MAX_QUALITY) {
      item.quality += 1;
    }
  }

  protected decreaseQuality(item: Item): void {
    if (item.quality > QualityItemUpdater.MIN_QUALITY) {
      item.quality -= 1;
    }
  }
}

class NormalItemUpdater extends QualityItemUpdater {
  update(item: Item): void {
    this.decreaseQuality(item);
    item.sellIn -= 1;

    if (item.sellIn < QualityItemUpdater.EXPIRED) {
      this.decreaseQuality(item);
    }
  }
}

class ConjuredItemUpdater extends QualityItemUpdater {
  update(item: Item): void {
    item.quality = Math.max(QualityItemUpdater.MIN_QUALITY, item.quality);
    this.decreaseQuality(item);
    this.decreaseQuality(item);
    item.sellIn -= 1;

    if (item.sellIn < QualityItemUpdater.EXPIRED) {
      this.decreaseQuality(item);
      this.decreaseQuality(item);
    }
  }
}

class AgedBrieUpdater extends QualityItemUpdater {
  update(item: Item): void {
    this.increaseQuality(item);
    item.sellIn -= 1;

    if (item.sellIn < QualityItemUpdater.EXPIRED) {
      this.increaseQuality(item);
    }
  }
}

class BackstagePassUpdater extends QualityItemUpdater {
  private static readonly SELL_IN_THRESHOLD = 11;
  private static readonly SELL_IN_NEAR_CONCERT = 6;

  update(item: Item): void {
    this.increaseQuality(item);

    if (item.sellIn < BackstagePassUpdater.SELL_IN_THRESHOLD) {
      this.increaseQuality(item);
    }

    if (item.sellIn < BackstagePassUpdater.SELL_IN_NEAR_CONCERT) {
      this.increaseQuality(item);
    }

    item.sellIn -= 1;

    if (item.sellIn < QualityItemUpdater.EXPIRED) {
      item.quality = QualityItemUpdater.MIN_QUALITY;
    }
  }
}

class SulfurasUpdater implements ItemUpdater {
  update(_item: Item): void {
  }
}

export class GildedRose {
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly CONJURED_PREFIX = 'Conjured ';

  items: Array<Item>;

  private readonly normalUpdater = new NormalItemUpdater();
  private readonly conjuredUpdater = new ConjuredItemUpdater();
  private readonly updaters = new Map<string, ItemUpdater>([
    [GildedRose.AGED_BRIE, new AgedBrieUpdater()],
    [GildedRose.BACKSTAGE_PASSES, new BackstagePassUpdater()],
    [GildedRose.SULFURAS, new SulfurasUpdater()],
  ]);

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Array<Item> {
    for (const item of this.items) {
      const updater =
        this.updaters.get(item.name) ??
        (item.name.startsWith(GildedRose.CONJURED_PREFIX)
          ? this.conjuredUpdater
          : this.normalUpdater);
      updater.update(item);
    }

    return this.items;
  }
}
