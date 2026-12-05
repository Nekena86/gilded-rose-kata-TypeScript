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

  protected increaseQuality(item: Item, amount = 1): void {
    for (let count = 0; count < amount; count += 1) {
      if (item.quality >= QualityItemUpdater.MAX_QUALITY) {
        break;
      }

      item.quality += 1;
    }
  }

  protected decreaseQuality(item: Item, amount = 1): void {
    for (let count = 0; count < amount; count += 1) {
      if (item.quality <= QualityItemUpdater.MIN_QUALITY) {
        break;
      }

      item.quality -= 1;
    }
  }
}

abstract class PerishableItemUpdater extends QualityItemUpdater {
  constructor(private readonly qualityLossPerDay: number) {
    super();
  }

  update(item: Item): void {
    this.decreaseQuality(item, this.qualityLossPerDay);
    item.sellIn -= 1;

    if (item.sellIn < QualityItemUpdater.EXPIRED) {
      this.decreaseQuality(item, this.qualityLossPerDay);
    }
  }
}

class NormalItemUpdater extends PerishableItemUpdater {
  constructor() {
    super(1);
  }
}

class ConjuredItemUpdater extends PerishableItemUpdater {
  constructor() {
    super(2);
  }

  update(item: Item): void {
    item.quality = Math.max(QualityItemUpdater.MIN_QUALITY, item.quality);
    super.update(item);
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
    let qualityIncrease = 1;
    if (item.sellIn < BackstagePassUpdater.SELL_IN_THRESHOLD) {
      qualityIncrease += 1;
    }

    if (item.sellIn < BackstagePassUpdater.SELL_IN_NEAR_CONCERT) {
      qualityIncrease += 1;
    }

    this.increaseQuality(item, qualityIncrease);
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
  private static readonly NORMAL_UPDATER = new NormalItemUpdater();
  private static readonly CONJURED_UPDATER = new ConjuredItemUpdater();
  private static readonly SPECIAL_UPDATERS = new Map<string, ItemUpdater>([
    [GildedRose.AGED_BRIE, new AgedBrieUpdater()],
    [GildedRose.BACKSTAGE_PASSES, new BackstagePassUpdater()],
    [GildedRose.SULFURAS, new SulfurasUpdater()],
  ]);

  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Array<Item> {
    for (const item of this.items) {
      const updater =
        GildedRose.SPECIAL_UPDATERS.get(item.name) ??
        (item.name.startsWith(GildedRose.CONJURED_PREFIX)
          ? GildedRose.CONJURED_UPDATER
          : GildedRose.NORMAL_UPDATER);
      updater.update(item);
    }

    return this.items;
  }
}
