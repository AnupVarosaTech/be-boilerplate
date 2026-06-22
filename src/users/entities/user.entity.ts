import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';

// Re-export Prisma's generated enum so the rest of the app uses the same type.
export { Role };
registerEnumType(Role, { name: 'Role', description: 'User role' });

@ObjectType()
export class User {
  @ApiProperty({ example: 'clxyz...' })
  @Field(() => ID)
  id: string;

  @ApiProperty({ example: 'user@example.com' })
  @Field()
  email: string;

  @ApiProperty({ example: 'John Doe', required: false })
  @Field({ nullable: true })
  name?: string;

  @ApiProperty({ enum: Role, example: Role.USER })
  @Field(() => Role)
  role: Role;

  @ApiProperty()
  @Field()
  createdAt: Date;

  @ApiProperty()
  @Field()
  updatedAt: Date;
}
