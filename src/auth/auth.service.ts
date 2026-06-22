import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '@src/users';
import { AuthResponse, LoginInput, RegisterInput } from '@src/auth/dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(input: RegisterInput): Promise<AuthResponse> {
    const user = await this.usersService.create(input);
    return { accessToken: this.sign(user), user: this.normalize(user) };
  }

  async login(input: LoginInput): Promise<AuthResponse> {
    const user = await this.usersService.findByEmail(input.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const valid = await bcrypt.compare(input.password, user.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    const { password: _, ...safeUser } = user;
    return { accessToken: this.sign(safeUser), user: this.normalize(safeUser) };
  }

  private sign(user: { id: string; email: string; role: string }) {
    return this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });
  }

  /** Converts Prisma's `null` optional fields to `undefined` for GraphQL types. */
  private normalize<T extends { name?: string | null }>(user: T): T & { name?: string } {
    return { ...user, name: user.name ?? undefined };
  }
}
