import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Role } from '@/common/constants/role.enum';
import { ApiAuth } from '@/common/decorators/api-auth.decorator';
import { QueryDashboardDto } from './dto/query-dashboard.dto';
import { DashboardService } from './dashboard.service';

@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  /** Cards, order count per status, and daily sales / profit / order count */
  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('stats')
  stats(@Query() query: QueryDashboardDto) {
    return this.dashboardService.stats(query);
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('recent-orders')
  recentOrders() {
    return this.dashboardService.recentOrders();
  }

  @ApiAuth(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('top-products')
  topProducts(@Query() query: QueryDashboardDto) {
    return this.dashboardService.topProducts(query);
  }
}
