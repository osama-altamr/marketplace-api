export class RegisterDto {
  email!: string;
  password!: string;
  role!: 'Merchant' | 'Customer';
}
