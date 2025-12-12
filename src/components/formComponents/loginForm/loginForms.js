import IconInput from '@/components/ui/formUI/iconInput/iconInput';
import PasswordInput from '@/components/ui/formUI/passwordInput/passwordInput';
import Button from '@/components/ui/button/button';
import Checkbox from '@/components/ui/formUI/checkBox/checkBox';
import Label from '@/components/ui/formUI/label/label';
import { User } from 'lucide-react';


export default function LoginForm({ form, setForm, errors, setErrors, onSubmit }) {
    return (
        <div className="rounded-2xl w-[55%] p-12 shadow-2xl bg-[#1a1a1a]">
            <h2 className="text-3xl font-bold mb-6 text-[#FF6B35]">Welcome Back</h2>
            <div className="space-y-6">
                <div>
                    <Label htmlFor="userOrEmail">Username or Email</Label>
                    <IconInput
                        icon={<User size={20} />}
                        id="userOrEmail"
                        name="userOrEmail"
                        value={form.userOrEmail}
                        onChange={(e) => { setForm(prev => ({ ...prev, userOrEmail: e.target.value })); setErrors(prev => ({ ...prev, userOrEmail: '' })); }}
                        placeholder="Enter username or email"
                        error={errors.userOrEmail}
                    />
                </div>


                <div>
                    <Label htmlFor="password">Password</Label>
                    <PasswordInput
                        id="password"
                        name="password"
                        value={form.password}
                        onChange={(e) => { setForm(prev => ({ ...prev, password: e.target.value })); setErrors(prev => ({ ...prev, password: '' })); }}
                        placeholder="Enter password"
                        error={errors.password}
                    />
                </div>


                <div>
                    <Checkbox
                        id="acceptTerms"
                        name="acceptTerms"
                        checked={form.acceptTerms}
                        onChange={(e) => { setForm(prev => ({ ...prev, acceptTerms: e.target.checked })); setErrors(prev => ({ ...prev, acceptTerms: '' })); }}
                        label={<>I accept the <span className="text-[#FF6B35]">terms and conditions</span></>}
                        error={errors.acceptTerms}
                    />
                </div>


                <Button onClick={onSubmit}>Login</Button>
            </div>
        </div>
    );
}