import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/health/version (GET)', async () => {
    const res = await request(app.getHttpServer()).get('/health/version').expect(200);
    const body = res.body as { version: string; timestamp: string };

    expect(typeof body.version).toBe('string');
    expect(new Date(body.timestamp).toISOString()).toBe(body.timestamp);
  });
});
