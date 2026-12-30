import { type INestApplication, ValidationPipe } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'

export function configureApplication(app: INestApplication) {
    app.setGlobalPrefix('api')
    app.useGlobalPipes(
        new ValidationPipe({
            transform: true,
            whitelist: true,
            forbidNonWhitelisted: true,
        }),
    )
    const options = new DocumentBuilder()
        .setTitle('ТРВП-009 · Склад')
        .setDescription('Управление заказами, позициями и отгрузкой')
        .setVersion('2.0')
        .build()
    SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, options))
}
