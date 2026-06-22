import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from '@src/auth/auth.service';
import { CurrentUser, Public } from '@src/auth/decorators';
import { AuthResponse, LoginInput, RegisterInput } from '@src/auth/dto';
import { RequestUser } from '@src/auth/strategies';
import { UsersService } from '@src/users';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Public()
  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, type: AuthResponse })
  register(@Body() input: RegisterInput): Promise<AuthResponse> {
    return this.authService.register(input);
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login and receive a JWT' })
  @ApiResponse({ status: 200, type: AuthResponse })
  login(@Body() input: LoginInput): Promise<AuthResponse> {
    return this.authService.login(input);
  }

  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get the authenticated user profile' })
  me(@CurrentUser() currentUser: RequestUser) {
    return this.usersService.findById(currentUser.userId);
  }
}
