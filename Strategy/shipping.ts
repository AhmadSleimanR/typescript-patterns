interface ShippingStrategy{
    calculate(weight: number): number;
}

class Fedex implements ShippingStrategy{
    private priceKg: number = 1.5;
    calculate(weight: number): number {
        return this.priceKg * weight;
    }
}

class UPS implements ShippingStrategy{
    private priceKg: number = 2.0;
    calculate(weight: number): number {
        return this.priceKg * weight;
    }
}

class ShippingContext{
    private company: ShippingStrategy;

    constructor(company: ShippingStrategy){
        this.company = company;
    }

    setCompany(company: ShippingStrategy){
        this.company = company;
    }

    calculateCost(weight: number){
        return this.company.calculate(weight);
    }
}