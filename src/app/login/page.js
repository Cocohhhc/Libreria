'use client'
import LoginForm from "@/components/formComponents/loginForm/loginForms";
import RegisterForm from "@/components/formComponents/registerForm/register";
import { useState } from "react";


export default function AuthPage() {
    const [activeTab, setActiveTab] = useState('login');

    const [loginForm, setLoginForm] = useState({ userOrEmail: '', password: '', acceptTerms: false });
    const [loginErrors, setLoginErrors] = useState({});

    const [registerForm, setRegisterForm] = useState({
        username: '', age: '', email: '', password: '', confirmPassword: '', interests: [],
        cardNumber: '', cardName: '', expiryDate: '', cvv: ''
    });
    const [registerErrors, setRegisterErrors] = useState({});

    const toggleInterest = (interest) => {
        setRegisterForm(prev => ({
            ...prev,
            interests: prev.interests.includes(interest) ? prev.interests.filter(i => i !== interest) : [...prev.interests, interest]
        }));
    };

    const formatCardNumber = (value) => {
        const cleaned = value.replace(/\s/g, '').slice(0, 16);
        const chunks = cleaned.match(/.{1,4}/g);
        return chunks ? chunks.join(' ') : cleaned;
    };

    const formatExpiryDate = (value) => {
        const cleaned = value.replace(/\D/g, '');
        if (cleaned.length >= 3) return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
        if (cleaned.length >= 1) return cleaned;
        return '';
    };

    const handleLoginSubmit = () => {
        const errors = {};
        if (!loginForm.userOrEmail) {
            errors.userOrEmail = 'Username or email is required';
        } else if (loginForm.userOrEmail.includes('@') && !validateEmail(loginForm.userOrEmail)) {
            errors.userOrEmail = 'Invalid email format';
        }

        if (!loginForm.password) {
            errors.password = 'Password is required';
        } else if (loginForm.password.length < 8) {
            errors.password = 'Password must be at least 8 characters';
        }

        if (!loginForm.acceptTerms) {
            errors.acceptTerms = 'You must accept the terms and conditions';
        }

        setLoginErrors(errors);

        if (Object.keys(errors).length === 0) {
            alert('Login successful!');
            console.log('Login:', loginForm);
        }
    };

    const handleRegisterSubmit = () => {
        const errors = {};
        const usernameError = validateUsername(registerForm.username);
        if (usernameError) errors.username = usernameError;
        if (!registerForm.age) errors.age = 'Age is required';
        else if (parseInt(registerForm.age) < 13) errors.age = 'You must be at least 13 years old';
        else if (parseInt(registerForm.age) > 120) errors.age = 'Please enter a valid age';

        if (!registerForm.email) errors.email = 'Email is required';
        else if (!validateEmail(registerForm.email)) errors.email = 'Invalid email format';

        const passwordErrors = validatePassword(registerForm.password);
        if (passwordErrors.length) errors.password = passwordErrors;

        if (registerForm.password !== registerForm.confirmPassword) errors.confirmPassword = 'Passwords do not match';

        if (registerForm.interests.length === 0) errors.interests = 'Select at least one interest';

        const cardError = validateCardNumber(registerForm.cardNumber);
        if (cardError) errors.cardNumber = cardError;

        if (!registerForm.cardName) errors.cardName = 'Cardholder name is required';

        const expiryError = validateExpiryDate(registerForm.expiryDate);
        if (expiryError) errors.expiryDate = expiryError;

        const cvvError = validateCVV(registerForm.cvv);
        if (cvvError) errors.cvv = cvvError;

        setRegisterErrors(errors);

        if (Object.keys(errors).length === 0) {
            alert('Registration successful!');
            console.log('Register:', registerForm);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center  p-4 bg-[#0a0a0a]">
            <div className="w-full max-w-5xl grid place-items-center ">
                <div className="flex gap-4 mb-8 justify-center">
                    <button onClick={() => setActiveTab('login')} className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === 'login' ? 'bg-[#FF6B35] scale-[1.05]' : 'bg-[#1a1a1a]'} text-white`}>Login</button>
                    <button onClick={() => setActiveTab('register')} className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === 'register' ? 'bg-[#FF6B35] scale-[1.05]' : 'bg-[#1a1a1a]'} text-white`}>Register</button>
                </div>

                {activeTab === 'login' && (
                    <LoginForm form={loginForm} setForm={setLoginForm} errors={loginErrors} setErrors={setLoginErrors} onSubmit={handleLoginSubmit} />
                )}

                {activeTab === 'register' && (
                    <RegisterForm
                        form={registerForm}
                        setForm={(updater) => {
                            // updater could be object or fn
                            if (typeof updater === 'function') setRegisterForm(updater);
                        }}
                        setErrors={setRegisterErrors}
                        errors={registerErrors}
                        interestOptions={interestOptions}
                        toggleInterest={toggleInterest}
                        onSubmit={() => {
                            // apply formatting before validation
                            setRegisterForm(prev => ({ ...prev, cardNumber: formatCardNumber(prev.cardNumber), expiryDate: formatExpiryDate(prev.expiryDate) }));
                            handleRegisterSubmit();
                        }}
                    />
                )}
            </div>
        </div>
    );
}
