import { Module } from '@nestjs/common';
import { DemoModule } from './demo/demo.module';
import { FileGeneratedModule } from './file-generated/file-generated.module';

@Module({
  imports: [DemoModule, FileGeneratedModule],
})
export class AppModule {}
