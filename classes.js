class Person {
    constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    }
    
    
    getFullName() {
    return `${this.firstName} ${this.lastName}`;
    }
    
    
    celebrateBirthday() {
    this.age += 1;
    return `Happy ${this.age}th birthday, ${this.firstName}!`;
    }
    
    
    static species() {
    return 'Homo sapiens';
    }
    }
    
    
    class Student extends Person {
    constructor(firstName, lastName, age, level) {
    super(firstName, lastName, age);
    this.level = level; // e.g. "100", "200"
    }
    
    
    study(subject) {
    return `${this.getFullName()} is studying ${subject} at level ${this.level}.`;
    }
    }
    
    
    // Example usage when run directly
    if (typeof module !== 'undefined' && require.main === module) {
    const s = new Student('Ada', 'Lovelace', 28, '300');
    console.log(s.getFullName());
    console.log(s.study('Algorithms'));
    console.log(Person.species());
    }
    
    
    module.exports = { Person, Student };