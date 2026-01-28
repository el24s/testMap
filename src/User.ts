import {faker} from '@faker-js/faker'

export class User {
    name: string;
    location: {
        lat: number,
        lon: number
    }

// vide pour pouvoir generer des user grace a une librairie faker
    constructor() {
        this.name = faker.name.fullName();
        this.location =  {
            lat: parseFloat(faker.address.latitude()),
            lon: parseFloat(faker.address.longitude())
        };
    }
}