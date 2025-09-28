function checkAge(a) {
    return a >= 18 ? 'adult' : 'minor';
    }
    
    
    const status = checkAge(17); // 'minor'
    
    
    module.exports = { checkAge, status };