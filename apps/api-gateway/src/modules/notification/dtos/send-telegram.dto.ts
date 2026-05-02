import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class SendTelegramDto {
    @ApiProperty({
        example: '123456789',
        description: 'ID получателя в Telegram',
    })
    @IsString()
    @IsNotEmpty()
    recipientId!: string;

    @ApiProperty({
        example: 'тестовое сообщение',
        description: 'Текст сообщения',
    })
    @IsString()
    @IsNotEmpty()
    message!: string;
}
