import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
// import { AzureCosmosDbModule } from '@nestjs/azure-database';
import { User } from '../../shared/db-entities/user.entity';
import { AdminUserService } from '../../shared/services/admin/admin-user.service';
import { AdminUserRepository } from '../../shared/repository/admin/admin-user.repository';
import { AdminUsersController } from './admin-users.controller';
import { PasswordService } from '../auth/password.service';
import { AdminSitesController } from './admin-sites.controller';
import { AdminSiteService } from '../../shared/services/admin/admin-site.service';
import { AdminSiteRepository } from '../../shared/repository/admin/admin-site.repository';
import { AdminBlogController } from './admin-blog.controller';
import { AdminContentController } from './admin-content.controller';
import { AdminHomeController } from './admin-home.controller';
import { AdminMediaController } from './admin-media.controller';
import { AdminTSWatchController } from './admin-ts-watch.controller';
import { AdminHomeService } from '../../shared/services/admin/admin-home.service';
import { AdminHomeRepository } from '../../shared/repository/admin/admin-home.repository';
import { AdminContentService } from '../../shared/services/admin/admin-content.service';
import { AdminContentRepository } from '../../shared/repository/admin/admin-content.repository';
import { AdminMediaService } from '../../shared/services/admin/admin-media.service';
import { AdminMediaRepository } from '../../shared/repository/admin/admin-media.repository';
import { AdminBlogService } from '../../shared/services/admin/admin-blog.service';
import { AdminBlogRepository } from '../../shared/repository/admin/admin-blog.repository';
import { AdminTSWatchService } from '../../shared/services/admin/admin-ts-watch.service';
import { AdminTSWatchRepository } from '../../shared/repository/admin/admin-ts-watch.repository';

@Module({
  providers: [
    AdminUserService,
    AdminUserRepository,
    PasswordService,
    AdminSiteService,
    AdminSiteRepository,
    AdminHomeService,
    AdminHomeRepository,
    AdminContentService,
    AdminContentRepository,
    AdminMediaService,
    AdminMediaRepository,
    AdminBlogService,
    AdminBlogRepository,
    AdminTSWatchService,
    AdminTSWatchRepository
  ],
  controllers: [
    AdminController,
    AdminUsersController,
    AdminSitesController,
    AdminBlogController,
    AdminContentController,
    AdminHomeController,
    AdminMediaController,
    AdminTSWatchController
  ]
})
export class AdminModule {}
