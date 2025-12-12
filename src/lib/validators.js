export function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}


export function validatePassword(password) {
    const errors = [];
    if (password.length < 8) errors.push('At least 8 characters');
    if (!/[A-Z]/.test(password)) errors.push('One uppercase letter');
    if (!/[a-z]/.test(password)) errors.push('One lowercase letter');
    if (!/[0-9]/.test(password)) errors.push('One number');
    if (!/[!@#$%^&*]/.test(password)) errors.push('One special character (!@#$%^&*)');
    return errors;
}


export function validateUsername(username) {
    if (username.length < 3) return 'Username must be at least 3 characters';
    if (username.length > 20) return 'Username must be less than 20 characters';
    if (!/^[a-zA-Z0-9_]+$/.test(username)) return 'Only letters, numbers, and underscores allowed';
    return null;
}


export function validateCardNumber(number) {
    const cleaned = number.replace(/\s/g, '');
    if (!/^\d{16}$/.test(cleaned)) return 'Card number must be 16 digits';
    return null;
}


export function validateExpiryDate(date) {
    if (!/^\d{2}\/\d{2}$/.test(date)) return 'Format: MM/YY';
    const [month] = date.split('/');
    if (parseInt(month) < 1 || parseInt(month) > 12) return 'Invalid month';
    return null;
}


export function validateCVV(cvv) {
    if (!/^\d{3,4}$/.test(cvv)) return 'CVV must be 3-4 digits';
    return null;
}