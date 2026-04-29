import { Container, CosmosClient } from "@azure/cosmos";
import { Injectable, Logger } from '@nestjs/common';
import { Content } from '../db-entities/content.entity';

@Injectable()
export class ContentRepository {
  private logger = new Logger(this.constructor.name);
  private container: Container = {} as Container;
  private key = process.env['AZURE_COSMOS_DB_KEY'] ?? '';
  private endpoint = process.env['AZURE_COSMOS_DB_ENDPOINT'] ?? '';
  private databaseName = process.env['AZURE_COSMOS_DB_NAME'] ?? '';
  private containerName = 'contents';
  private partitionKeyPath = ['/contentType'];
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

  async create(item: Content): Promise<Content | undefined> {
    item.createdAt = new Date();
    const response = await this.container.items.create(item);
    this.logger.verbose(`Create RUs: ${response.requestCharge}`);
    return response.resource;
  }

  async upsert(item: Content): Promise<Content | undefined> {
    if (item.contentId) {
      const updateItem = await this.findOneByContentId(item.contentId);
      if (updateItem) {
        updateItem.siteId = item.siteId;
        updateItem.siteName = item.siteId;
        updateItem.siteSection = item.siteSection;
        updateItem.contentType = item.contentType;
        updateItem.title = item.title;
        updateItem.subTitle = item.subTitle;
        updateItem.description = item.description;
        updateItem.article = item.article;
        updateItem.linkToContentSite = item.linkToContentSite;
        updateItem.urlOfContent = item.urlOfContent;
        updateItem.creator = item.creator;
        updateItem.tags = item.tags;
        item.updatedAt = new Date();
        const response = await this.container.items.upsert<Content>(updateItem);
        this.logger.verbose(`Upsert RUs: ${response.requestCharge}`);
        return response.resource;
      } else {
        return undefined;
      }
    }
   return undefined;
  }

  async remove(id: string, partitionKeyValue: any) {
    const item = this.container.item(id, partitionKeyValue);
    const result = await item.delete();
    this.logger.verbose(`Remove item RUs: ${result.requestCharge}`);
  }

  async findAll(): Promise<Content[]> {
    const querySpec = {
      query: 'SELECT * FROM root r',
    };

    const results = await this.container.items
      .query(querySpec, {})
      .fetchAll();
    this.logger.verbose(`Find By Id RUs: ${results.requestCharge}`);
    return results.resources;
  }

  async getAllBySiteId(siteId: string): Promise<Content[]> {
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
    return results.resources;
  }

  async getAllBySiteNameAndSection(
    siteName: string,
    siteSection: string
  ): Promise<Content[]> {
    const querySpec = {
      query:
        'SELECT * FROM contents AS c Where c.siteName=@siteName AND c.siteSection=@siteSection',
      parameters: [
        {
          name: '@siteName',
          value: siteName,
        },
        {
          name: '@siteSection',
          value: siteSection,
        },
      ],
    };

    const results = await this.container.items
      .query(querySpec, {})
      .fetchAll();
    this.logger.verbose(
      `Find By siteName && siteSection RUs: ${results.requestCharge}`
    );
    return results.resources;
  }

  async findOneByContentId(contentId: string): Promise<Content | undefined> {
    const querySpec = {
      query: 'SELECT * FROM root r WHERE r.contentId=@contentId',
      parameters: [
        {
          name: '@contentId',
          value: contentId,
        },
      ],
    };

    const results = await this.container.items
      .query(querySpec, {})
      .fetchAll();
    this.logger.verbose(`Find By contentId RUs: ${results.requestCharge}`);
    return results.resources.shift();
  }

  async count(): Promise<number> {
    const querySpec = {
      query: 'SELECT VALUE COUNT(1) FROM root r',
    };

    const results = await this.container.items.query(querySpec).fetchAll();
    this.logger.verbose(`Count RUs: ${results.requestCharge}`);
    return results.resources.shift();
  }
}
