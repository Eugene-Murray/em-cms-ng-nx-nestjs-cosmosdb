import { Container, CosmosClient } from '@azure/cosmos';
import { Injectable, Logger } from '@nestjs/common';
import { Site } from '../../db-entities/site.entity';

@Injectable()
export class AdminContentRepository {
  private logger = new Logger(this.constructor.name);

  private container!: Container;
  private key = process.env['AZURE_COSMOS_DB_KEY'] ?? '';
  private endpoint = process.env['AZURE_COSMOS_DB_ENDPOINT'] ?? '';
  private databaseName = process.env['AZURE_COSMOS_DB_NAME'] ?? '';
  private containerName = 'sites';
  private partitionKeyPath = ['/siteType'];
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

    async create(item: Site): Promise<Site | undefined> {
        item.createdAt = new Date();
        const response = await this.container.items.create(item);
        this.logger.verbose(`Create RUs: ${response.requestCharge}`);
        return response.resource;
    }

    async upsert(item: Site): Promise<Site | undefined> {
        item.updatedAt = new Date();
        const response = await this.container.items.upsert<Site>(item);
        this.logger.verbose(`Upsert RUs: ${response.requestCharge}`);
        return response.resource;
    }

    async remove(id: string, partitionKeyValue: any): Promise<boolean> {
        const item = this.container.item(id, partitionKeyValue);
        const result = await item.delete();
        this.logger.verbose(`Remove item RUs: ${result.requestCharge}`);
        return true;
    }

    async findAll(): Promise<Site[]> {
        const querySpec = {
            query: 'SELECT * FROM root r',
        };

        const results = await this.container.items
            .query(querySpec, {})
            .fetchAll();
        this.logger.verbose(`Find By Id RUs: ${results.requestCharge}`);
        return results.resources;
    }

    async getBySiteId(siteId: string): Promise<Site | undefined> {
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

    async getSiteName(siteName: string): Promise<Site | undefined> {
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
      this.logger.verbose(`Find By userId RUs: ${results.requestCharge}`);
      return results.resources.shift();
    }
}
