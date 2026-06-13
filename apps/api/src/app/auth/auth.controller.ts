import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginRequest } from '@mpower-platform/shared/contracts/auth.contracts';
import { Public } from '../common/public.decorator';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Public()
  @Post('login')
  async login(@Body() dto: LoginRequest) {
    return this.auth.login(dto);
  }

  @Public()
  @Post('refresh')
  async refresh(@Body('refreshToken') token: string) {
    return this.auth.refresh(token);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async me(@Req() req: any) {
    return {
      user: { id: req.user.userId, email: req.user.email },
      tenantId: req.user.tenantId,
      roles: req.user.roles,
    };
  }
}
