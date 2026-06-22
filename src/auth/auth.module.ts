import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { UsersModule } from '@src/users';
import { AuthController } from '@src/auth/auth.controller';
import { AuthResolver } from '@src/auth/auth.resolver';
import { AuthService } from '@src/auth/auth.service';
import { JwtStrategy } from '@src/auth/strategies';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService): JwtModuleOptions => ({
        secret: configService.getOrThrow<string>('jwt.secret'),
        signOptions: {
          // Cast is safe: env is validated by Joi to be a valid ms string (e.g. '7d').
          expiresIn: configService.getOrThrow('jwt.expiresIn') as unknown as number,
        },
      }),
      inject: [ConfigService],
    }),
    UsersModule,
  ],
  providers: [AuthService, AuthResolver, JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
