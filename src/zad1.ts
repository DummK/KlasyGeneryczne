class ProductInfo<T> {

    constructor(public id: T, public name: string) {}



    getDisplayName(): string {

        return `[${this.id}] ${this.name}`;

    }



    getId(): T {

        return this.id;

    }

}

const p1 = new ProductInfo("p1Id", "blablabla")
const p2 = new ProductInfo(67, "blablabla")

type ID = {
    nr: number;
    description: string
}

const p3 = new ProductInfo<ID>({
    nr: 6,
    description: "blublublubblu"
}, "blablabla")

console.log(p1.getDisplayName())
console.log(p2.getDisplayName())
console.log(p3.getDisplayName())
console.log(p3.getId())
