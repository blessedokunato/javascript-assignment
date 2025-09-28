const student = {
    id: 101,
    name: { first: 'Precious', last: 'Chukwu' },
    scores: [80, 90, 75],
    };
    
    
    // Object destructuring with nested pattern and default value
    const {
    id,
    name: { first: firstName, last: lastName },
    scores: [math = 0, english = 0, comp = 0],
    classLevel = '100', // default when missing
    } = student;
    
    
    // Array destructuring
    const coords = [10, 20, 30];
    const [x, y, z] = coords;
    
    
    module.exports = { id, firstName, lastName, math, english, comp, classLevel, x, y, z };