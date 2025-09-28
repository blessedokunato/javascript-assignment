const people = [
    { name: 'Tunde', age: 22 },
    { name: 'Ife', age: 19 },
    { name: 'Emeka', age: 30 },
    ];
    
    
    const names = people.map(p => p.name);
    const adults = people.filter(p => p.age >= 21);
    const totalAge = people.reduce((sum, p) => sum + p.age, 0);
    const firstMinor = people.find(p => p.age < 20);
    const hasSenior = people.some(p => p.age >= 65);
    const allAdults = people.every(p => p.age >= 18);
    
    
    module.exports = { names, adults, totalAge, firstMinor, hasSenior, allAdults };