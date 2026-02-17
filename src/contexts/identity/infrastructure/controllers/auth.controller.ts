import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { RegisterCommand } from '../../application/commands/register.command';
import { LoginCommand } from '../../application/commands/login.command';
import { RegisterHandler } from '../../application/handlers/register.handler';
import { LoginHandler } from '../../application/handlers/login.handler';
import { GetProfileQuery } from '../../application/queries/get-profile.query';
import { GetProfileHandler } from '../../application/query-handlers/get-profile.handler';
import { RegisterDto } from '../../application/dtos/register.dto';
import { LoginDto } from '../../application/dtos/login.dto';
import { JwtAuthGuard } from '../../../../shared/common/guards/jwt-auth.guard';
import { CurrentUser } from '../../../../shared/common/decorators/current-user.decorator';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly registerHandler: RegisterHandler,
    private readonly loginHandler: LoginHandler,
    private readonly getProfileHandler: GetProfileHandler,
  ) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    const command = new RegisterCommand(dto.email, dto.password, dto.role);
    return this.registerHandler.execute(command);
  }

  @Post('login')
  async login(@Body() dto: LoginDto) {
    const command = new LoginCommand(dto.email, dto.password);
    return this.loginHandler.execute(command);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async profile(@CurrentUser() user: { sub: string }) {
    const query = new GetProfileQuery(user.sub);
    return this.getProfileHandler.execute(query);
  }
}
