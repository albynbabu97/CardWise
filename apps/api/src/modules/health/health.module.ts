import { Controller, Get, Module } from "@nestjs/common";

@Controller("health")
class HealthController {
  @Get()
  getHealth() {
    return {
      data: {
        status: "ok",
        service: "cardwise-api",
        timestamp: new Date().toISOString()
      }
    };
  }
}

@Module({
  controllers: [HealthController]
})
export class HealthModule {}
