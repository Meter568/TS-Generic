interface Deliverable {
    getDeliveryCost(): number;
}

abstract class Parcel implements Deliverable {
    public trackingNumber: number;
    public weight: number;

    constructor(trackingNumber: number, weight: number) {
        this.trackingNumber = trackingNumber;
        this.weight = weight;
    }

    abstract getDeliveryCost(): number;
}

class DomesticParcel extends Parcel {
    constructor(
        trackingNumber: number,
        weight: number,
        public region: string,
    ) {
        super(trackingNumber, weight);
        this.region = region;
    }

    getDeliveryCost(): number {
        return this.weight * 10;
    }
}

class InternationalParcel extends Parcel {
    constructor(
        trackingNumber: number,
        weight: number,
        public countryDestination: string,
    ) {
        super(trackingNumber, weight);
        this.countryDestination = countryDestination;
    }

    getDeliveryCost(): number {
        return this.weight * 50 + 100;
    }
}

class Warehouse<T> {
    private items: T[];

    constructor() {
        this.items = [];
    }

    addItem(item: T): void {
        this.items.push(item);
    }

    getAllItems(): T[] {
        return this.items;
    }
}

const domesticParcel = new DomesticParcel(1, 20, 'Zaporizhzhia');

const internationalParcel = new InternationalParcel(2, 30, 'The United States of America');

const warehouse = new Warehouse<Parcel>();

warehouse.addItem(domesticParcel);

warehouse.addItem(internationalParcel);

warehouse.getAllItems().forEach((p) => {
    console.log(`${p.constructor.name} #${p.trackingNumber}`);
    console.log(`Weight: ${p.weight}`);
    console.log(`Final delivery cost: ${p.getDeliveryCost()}`);
    console.log('\n');
});
