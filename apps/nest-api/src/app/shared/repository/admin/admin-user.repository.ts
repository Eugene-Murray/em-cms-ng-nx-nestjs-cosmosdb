import { Container, CosmosClient } from '@azure/cosmos';
import { Injectable, Logger } from '@nestjs/common';
import { User } from '../../db-entities/user.entity';

@Injectable()
export class AdminUserRepository {
  private logger = new Logger(this.constructor.name);

  private container!: Container;
  private key = process.env['AZURE_COSMOS_DB_KEY'] ?? '';
  private endpoint = process.env['AZURE_COSMOS_DB_ENDPOINT'] ?? '';
  private databaseName = process.env['AZURE_COSMOS_DB_NAME'] ?? '';
  private containerName = 'users';
  private partitionKeyPath = ['/siteId'];
  private cosmosClient: CosmosClient = new CosmosClient({ endpoint: this.endpoint, key: this.key });

  constructor() {
    this.init();
  }

  async init() {
    const { database }  = await this.cosmosClient.databases.createIfNotExists({ id: this.databaseName });
    const { container }  = await database.containers.createIfNotExists({
      id: this.containerName,
      partitionKey: {
          paths: this.partitionKeyPath
      }
    });
    this.container = container;
  }

    async create(item: User): Promise<User | undefined> {
        item.createdAt = new Date();
        const response = await this.container.items.create(item);
        this.logger.verbose(`Create RUs: ${response.requestCharge}`);
        return response.resource;
    }

    async upsert(item: User): Promise<User | undefined> {
        item.updatedAt = new Date();
        const response = await this.container.items.upsert<User>(item);
        this.logger.verbose(`Upsert RUs: ${response.requestCharge}`);
        return response.resource;
    }

    async remove(id: string, partitionKeyValue: any): Promise<boolean> {
        const item = this.container.item(id, partitionKeyValue);
        const result = await item.delete();
        this.logger.verbose(`Remove item RUs: ${result.requestCharge}`);
        return true;
    }

    async findAll(): Promise<User[]> {
        const querySpec = {
            query: 'SELECT * FROM root r',
        };

        const results = await this.container.items
            .query(querySpec, {})
            .fetchAll();
        this.logger.verbose(`Find By Id RUs: ${results.requestCharge}`);
        return results.resources;
    }

    async getBySiteId(siteId: string): Promise<User | undefined> {
        const querySpec = {
            query: 'SELECT * FROM root r WHERE r.siteId=@siteId',
            parameters: [
                {
                    name: '@siteId',
                    value: +siteId,
                },
            ],
        };

        const results = await this.container.items
            .query(querySpec, {})
            .fetchAll();
        this.logger.verbose(`Find By siteId RUs: ${results.requestCharge}`);
        return results.resources.shift();
    }

    async getByUserId(userId: string): Promise<User | undefined> {
      const querySpec = {
        query: 'SELECT * FROM root r WHERE r.userId=@userId',
        parameters: [
          {
            name: '@userId',
            value: userId,
          },
        ],
      };

      const results = await this.container.items
        .query(querySpec, {})
        .fetchAll();
      this.logger.verbose(`Find By userId RUs: ${results.requestCharge}`);
      return results.resources.shift();
    }

    async getByEmail(email: string): Promise<User | undefined> {
      const querySpec = {
        query: 'SELECT * FROM root r WHERE r.email=@email',
        parameters: [
          {
            name: '@email',
            value: email,
          },
        ],
      };

      const results = await this.container.items
        .query(querySpec, {})
        .fetchAll();
      this.logger.verbose(`Find By email RUs: ${results.requestCharge}`);
      return results.resources.shift();
    }
}
