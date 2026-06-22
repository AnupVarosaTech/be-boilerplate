import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { RequestUser } from '@src/auth/strategies';
import { CurrentUser } from '@src/auth/decorators';
import { CreateUserInput } from '@src/users/dto';
import { User } from '@src/users/entities';
import { UsersService } from '@src/users/users.service';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => [User], { name: 'users' })
  findAll() {
    return this.usersService.findAll();
  }

  @Query(() => User, { name: 'user' })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.usersService.findById(id);
  }

  @Query(() => User, { name: 'me' })
  me(@CurrentUser() currentUser: RequestUser) {
    return this.usersService.findById(currentUser.userId);
  }

  @Mutation(() => User)
  createUser(@Args('createUserInput') input: CreateUserInput) {
    return this.usersService.create(input);
  }
}
