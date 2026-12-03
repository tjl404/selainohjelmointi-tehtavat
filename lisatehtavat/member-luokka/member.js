class Member {
    constructor(id, firstName, lastName, city, birthYear, paid) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.city = city;
        this.birthYear = birthYear;
        this.paid = paid;
    }

    get fullName() {
        return this.firstName + " " + this.lastName;
    }

    age() {
        return new Date().getFullYear() - this.birthYear;
    }

    static fromObject(obj) {
        return new Member(obj.id, obj.firstName, obj.lastName, obj.city, obj.birthYear, obj.paid);
    }
}

const memberObjects = [];
for (const obj of members) {
  memberObjects.push(Member.fromObject(obj));
}

console.log(memberObjects[0].fullName);
console.log(memberObjects[0].age());
console.log(memberObjects[0]);