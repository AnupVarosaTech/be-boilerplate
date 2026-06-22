import { Mutation, Query, Resolver, Args } from '@nestjs/graphql';
import { AuthService } from '@src/auth/auth.service';
import { AuthResponse, LoginInput, RegisterInput } from '@src/auth/dto';
import { Public, CurrentUser } from '@src/auth/decorators';
import { RequestUser } from '@src/auth/strategies';
import { User, UsersService } from '@src/users';

@Resolver()
export class AuthResolver {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Public()
  @Mutation(() => AuthResponse)
  register(@Args('registerInput') input: RegisterInput): Promise<AuthResponse> {
    return this.authService.register(input);
  }

  @Public()
  @Mutation(() => AuthResponse)
  login(@Args('loginInput') input: LoginInput): Promise<AuthResponse> {
    return this.authService.login(input);
  }

  @Query(() => User, { name: 'me' })
  me(@CurrentUser() currentUser: RequestUser) {
    return this.usersService.findById(currentUser.userId);
  }
}
