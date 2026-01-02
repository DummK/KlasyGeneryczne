class Result<T> {
    constructor(public result: T | Error) {}

    isSuccess() {return !(this.result instanceof Error);}
    getValue() {
        if (this.isSuccess()) {
            return this.result as T;
        }
           throw new Error(`${this.result} is not successful`);
    }
    getError() {
        if (!this.isSuccess()) {
            return this.result as Error;
        }
        throw new Error(`${this.result} is successful`);
    }
}

const calculation1 = new Result(new Error("dzielenie przez 0"))
const calculation2 = new Result(67)

console.log(calculation1.getError());
console.log(calculation2.getValue())

console.log(calculation1.getValue());
