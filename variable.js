function demoVariables() {
    // const for values that won't be reassigned
    const PI = 3.14159;
    
    
    // let for block-scoped variables
    let radius = 2;
    
    
    if (radius > 0) {
    let area = PI * radius * radius; // block scoped
    console.log(`Area is ${area}`);
    }
    
    
    // trying to access area here would cause ReferenceError in real runtime
    // console.log(area); // <- would throw
    
    
    // showing reassignment of let
    radius = 3;
    console.log(`New radius: ${radius}`);
    }
    
    
    module.exports = { demoVariables };