/** 사용자 역할 */
export type UserRole = "customer" | "admin";

/** 사용자 */
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

/** 회원가입 요청 */
export interface SignUpRequest {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

/** 로그인 요청 */
export interface LoginRequest {
  email: string;
  password: string;
}

/** 인증 응답 */
export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
