import {faker} from '@faker-js/faker';

// sert a rendre une classe accesible aux autre package (epxort)
export class Compagny {
    name:string;
    catchphrase: string;
    location: {
        lat: number,
        lon: number
    }

    constructor() {
        this.name = faker.company.catchPhrase();
        this.location =  {
            lat: parseFloat(faker.address.latitude()),
            lon: parseFloat(faker.address.longitude())
        };
    }
}