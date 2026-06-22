import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsInt, IsOptional, Max, Min } from 'class-validator';

@ArgsType()
export class PaginationArgs {
  @Field(() => Int, { defaultValue: 0, description: 'Number of records to skip' })
  @IsInt()
  @Min(0)
  @IsOptional()
  skip: number = 0;

  @Field(() => Int, { defaultValue: 20, description: 'Number of records to return (max 100)' })
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  take: number = 20;
}
