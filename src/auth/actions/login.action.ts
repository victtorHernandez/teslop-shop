import { tesloApi } from '@/api/tesloApi';
import type { AuthResponse } from '../interfaces/auth.response';

export const loginAction = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const { data } = await tesloApi.post<AuthResponse>('/auth/login', {
    email: email.trim().toLowerCase(),
    password,
  });

  return data;
};
