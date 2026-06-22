import { Field, ObjectType } from '@nestjs/graphql';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '@src/users/entities';

@ObjectType()
export class AuthResponse {
  @ApiProperty({ description: 'JWT access token' })
  @Field()
  accessToken: string;

  @ApiProperty({ type: () => User })
  @Field(() => User)
  user: User;
}
