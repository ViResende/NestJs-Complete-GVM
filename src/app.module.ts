import { Module } from '@nestjs/common';
import { DemoModule } from './demo/demo.module';
import { FileGeneratedModule } from './file-generated/file-generated.module';
import { StreamGeneratedModule } from './stream-generated/stream-generated.module';

@Module({
  imports: [DemoModule, FileGeneratedModule, StreamGeneratedModule],
})
export class AppModule {}
