import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'

import { AppModule } from './app.module'
import { configureApplication } from './config/application'

async function bootstrap() {
    const app = await NestFactory.create(AppModule)
    const config = app.get(ConfigService)

    configureApplication(app)
    app.enableShutdownHooks()

    await app.listen(Number(config.get('PORT', 3000)), config.get<string>('HOST', '127.0.0.1'))
}

void bootstrap()
