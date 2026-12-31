import { PropsWithChildren } from 'react';
import AuthProvider from '@/hooks/useAuth';

const LoginLayout = ({ children }: PropsWithChildren) => (
  <AuthProvider>{children}</AuthProvider>
);

export default LoginLayout;
