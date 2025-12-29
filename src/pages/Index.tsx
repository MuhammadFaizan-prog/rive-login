import { useState } from 'react';
import { useRive, useStateMachineInput } from '@rive-app/react-canvas';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const Index = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { rive, RiveComponent } = useRive({
    src: '/animations/login-section.riv',
    stateMachines: 'State Machine 1',
    autoplay: true,
  });

  const isCheckingInput = useStateMachineInput(rive, 'State Machine 1', 'isChecking');
  const isHandsUpInput = useStateMachineInput(rive, 'State Machine 1', 'isHandsUp');
  const numLookInput = useStateMachineInput(rive, 'State Machine 1', 'numLook');
  const trigSuccessInput = useStateMachineInput(rive, 'State Machine 1', 'trigSuccess');
  const trigFailInput = useStateMachineInput(rive, 'State Machine 1', 'trigFail');

  const handleEmailFocus = () => {
    if (isCheckingInput) isCheckingInput.value = true;
    if (isHandsUpInput) isHandsUpInput.value = false;
  };

  const handleEmailBlur = () => {
    if (isCheckingInput) isCheckingInput.value = false;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (numLookInput) {
      numLookInput.value = Math.min(e.target.value.length * 2, 100);
    }
  };

  const handlePasswordFocus = () => {
    if (isHandsUpInput) isHandsUpInput.value = true;
    if (isCheckingInput) isCheckingInput.value = false;
  };

  const handlePasswordBlur = () => {
    if (isHandsUpInput) isHandsUpInput.value = false;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@') && password.length >= 4) {
      trigSuccessInput?.fire();
    } else {
      trigFailInput?.fire();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex justify-center">
          <div className="w-64 h-64">
            <RiveComponent />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={handleEmailChange}
              onFocus={handleEmailFocus}
              onBlur={handleEmailBlur}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={handlePasswordFocus}
              onBlur={handlePasswordBlur}
            />
          </div>

          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Index;
