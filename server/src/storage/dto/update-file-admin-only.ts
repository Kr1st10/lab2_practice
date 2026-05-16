import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean } from "class-validator";

export class UpdateFileAdminOnly {
  @ApiProperty({
    description: "Доступен админу или нет",
    example: "true"
  })
  @IsBoolean()
  adminOnly: boolean;
}