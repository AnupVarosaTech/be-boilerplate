import { Field, InputType } from '@nestjs/graphql';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { Role } from '@src/users/entities';

@InputType()
export class CreateUserInput {
  @ApiProperty({ example: 'user@example.com' })
  @Field()
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password123', minLength: 8 })
  @Field()
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({ example: 'John Doe', required: false })
  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ enum: Role, required: false })
  @Field(() => Role, { nullable: true })
  @IsEnum(Role)
  @IsOptional()
  role?: Role;
}
