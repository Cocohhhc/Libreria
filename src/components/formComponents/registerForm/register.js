import Input from '@/components/ui/formUI/input/input';
import PasswordInput from '@/components/ui/formUI/passwordInput/passwordInput';
import Button from '@/components/ui/button/button';
import Label from '@/components/ui/formUI/label/label';
import { User, Mail, Calendar, CreditCard } from 'lucide-react';


export default function RegisterForm({ form, setForm, errors, setErrors, interestOptions, toggleInterest, onSubmit }) {
    return (
        <div className="rounded-2xl p-8 shadow-2xl bg-[#1a1a1a]">
            <h2 className="text-3xl font-bold mb-6 text-[#FF6B35]">Create Account</h2>
            <div className="space-y-6">
                <div>
                    <Label htmlFor="username">Username</Label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FF6B35]" size={20} />
                        <Input id="username" name="username" value={form.username} onChange={(e) => { setForm(prev => ({ ...prev, username: e.target.value })); setErrors(prev => ({ ...prev, username: '' })); }} placeholder="Choose a username" error={errors.username} />
                    </div>
                </div>
            </div>

            <div>
                <Label htmlFor="age">Age</Label>
                <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FF6B35]" size={20} />
                    <Input id="age" name="age" type="number" value={form.age} onChange={(e) => { setForm(prev => ({ ...prev, age: e.target.value })); setErrors(prev => ({ ...prev, age: '' })); }} placeholder="Enter your age" error={errors.age} />
                </div>
            </div>


            <div>
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FF6B35]" size={20} />
                    <Input id="email" name="email" type="email" value={form.email} onChange={(e) => { setForm(prev => ({ ...prev, email: e.target.value })); setErrors(prev => ({ ...prev, email: '' })); }} placeholder="Enter your email" error={errors.email} />
                </div>
            </div>


            <div>
                <Label htmlFor="password">Password</Label>
                <PasswordInput id="password" name="password" value={form.password} onChange={(e) => { setForm(prev => ({ ...prev, password: e.target.value })); setErrors(prev => ({ ...prev, password: '' })); }} placeholder="Create password" error={errors.password} />
            </div>


            <div>
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <PasswordInput id="confirmPassword" name="confirmPassword" value={form.confirmPassword} onChange={(e) => { setForm(prev => ({ ...prev, confirmPassword: e.target.value })); setErrors(prev => ({ ...prev, confirmPassword: '' })); }} placeholder="Confirm password" error={errors.confirmPassword} />
            </div>


            <div>
                <Label>Select Your Interests</Label>
                <div className="flex flex-wrap gap-3">
                    {interestOptions.map((interest) => (
                        <button
                            key={interest}
                            type="button"
                            onClick={() => { toggleInterest(interest); setErrors(prev => ({ ...prev, interests: '' })); }}
                            className={`px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${form.interests.includes(interest) ? 'bg-[#FF6B35] border-2 border-[#FF6B35] text-white' : 'bg-[#2a2a2a] text-white'}`}
                        >
                            {interest}
                        </button>
                    ))}
                </div>
                {errors.interests && <p className="mt-2 text-sm text-red-500">{errors.interests}</p>}
            </div>


            <div className="pt-4">
                <h3 className="text-xl font-bold mb-4 text-[#FF6B35]">Payment Information</h3>


                <div className="mb-4">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#FF6B35]" size={20} />
                        <Input id="cardNumber" name="cardNumber" value={form.cardNumber} onChange={(e) => { /* formatting handled in page */ setForm(prev => ({ ...prev, cardNumber: e.target.value })); setErrors(prev => ({ ...prev, cardNumber: '' })); }} placeholder="1234 5678 9012 3456" error={errors.cardNumber} />
                    </div>
                </div>
            </div>
        </div>
    )
};
