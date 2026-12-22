"use strict";
class Parcel {
    constructor(trackingNumber, weight) {
        this.trackingNumber = trackingNumber;
        this.weight = weight;
    }
}
class DomesticParcel extends Parcel {
    constructor(trackingNumber, weight, region) {
        super(trackingNumber, weight);
        this.region = region;
        this.region = region;
    }
    getDeliveryCost() {
        return this.weight * 10;
    }
}
class InternationalParcel extends Parcel {
    constructor(trackingNumber, weight, countryDestination) {
        super(trackingNumber, weight);
        this.countryDestination = countryDestination;
        this.countryDestination = countryDestination;
    }
    getDeliveryCost() {
        return this.weight * 50 + 100;
    }
}
class Warehouse {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getAllItems() {
        return this.items;
    }
}
const domesticParcel = new DomesticParcel(1, 20, 'Zaporizhzhia');
const internationalParcel = new InternationalParcel(2, 30, 'The United States of America');
const warehouse = new Warehouse();
warehouse.addItem(domesticParcel);
warehouse.addItem(internationalParcel);
warehouse.getAllItems().forEach((p) => {
    console.log(`${p.constructor.name} #${p.trackingNumber}`);
    console.log(`Weight: ${p.weight}`);
    console.log(`Final delivery cost: ${p.getDeliveryCost()}`);
    console.log('\n');
});
