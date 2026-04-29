import { Container, CosmosClient } from '@azure/cosmos';
import { Injectable, Logger } from '@nestjs/common';
import { Dashboard } from '../db-entities/dashboard.entity';

@Injectable()
export class DashboardRepository {
  private logger = new Logger(this.constructor.name);

  private container: Container = {} as Container;
  private key = process.env['AZURE_COSMOS_DB_KEY'] ?? '';
  private endpoint = process.env['AZURE_COSMOS_DB_ENDPOINT'] ?? '';
  private databaseName = process.env['AZURE_COSMOS_DB_NAME'] ?? '';
  private containerName = 'dashboards';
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

    async create(item: Dashboard): Promise<Dashboard | undefined> {
        item.createdAt = new Date();
        const response = await this.container.items.create(item);
        this.logger.verbose(`Create RUs: ${response.requestCharge}`);
        return response.resource;
    }

    async upsert(item: Dashboard): Promise<Dashboard | undefined> {
        item.updatedAt = new Date();
        const response = await this.container.items.upsert<Dashboard>(item);
        this.logger.verbose(`Upsert RUs: ${response.requestCharge}`);
        return response.resource;
    }

    async remove(id: string, partitionKeyValue: any) {
        const item = this.container.item(id, partitionKeyValue);
        const result = await item.delete();
        this.logger.verbose(`Remove item RUs: ${result.requestCharge}`);
    }

    async findAll(): Promise<Dashboard[]> {
        const querySpec = {
            query: 'SELECT * FROM root r',
        };

        const results = await this.container.items
            .query(querySpec, {})
            .fetchAll();
        this.logger.verbose(`Find By Id RUs: ${results.requestCharge}`);
        return results.resources;
    }

    async getBySiteId(siteId: string): Promise<Dashboard | undefined> {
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

    async getBySiteName(siteName: string): Promise<Dashboard | undefined> {
        const querySpec = {
            query: 'SELECT * FROM root r WHERE r.siteName=@siteName',
            parameters: [
                {
                    name: '@siteName',
                    value: siteName,
                },
            ],
        };

        const results = await this.container.items
            .query(querySpec, {})
            .fetchAll();
        this.logger.verbose(`Find By siteName RUs: ${results.requestCharge}`);
        return results.resources.shift();
    }
}
