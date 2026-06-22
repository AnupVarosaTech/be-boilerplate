import { Module } from '@nestjs/common';
import { UsersResolver } from '@src/users/users.resolver';
import { UsersService } from '@src/users/users.service';


@Module({
  providers: [UsersService, UsersResolver],
  exports: [UsersService],
})
export class UsersModule {}
