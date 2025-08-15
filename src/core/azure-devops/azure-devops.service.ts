// src/azure-devops/azure-devops.service.ts
import { Injectable, Logger, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config'; // Importa ConfigService
import * as azdev from 'azure-devops-node-api';
import { GitApi } from 'azure-devops-node-api/GitApi';

@Injectable()
export class AzureDevopsService {
    private readonly logger = new Logger(AzureDevopsService.name);
    private gitApi: GitApi;
    private organizationUrl: string;
    private projectName: string;

    constructor(private configService: ConfigService) {
        this.initializeAzureDevOpsConnection();
    }

    private async initializeAzureDevOpsConnection() {
        this.organizationUrl = this.configService.get<string>('AZURE_DEVOPS_ORG_URL')!;
        const token = this.configService.get<string>('AZURE_DEVOPS_PAT')!;
        this.projectName = this.configService.get<string>('PROJECT_NAME')!;

        if (!this.organizationUrl || !token || !this.projectName) {
            this.logger.error('Missing Azure DevOps configuration. Check .env file.');
            throw new InternalServerErrorException('Azure DevOps configuration is incomplete.');
        }

        try {
            const authHandler = azdev.getPersonalAccessTokenHandler(token);
            const connection = new azdev.WebApi(this.organizationUrl, authHandler);
            this.gitApi = await connection.getGitApi();
            this.logger.log('Successfully connected to Azure DevOps API.');
        } catch (error) {
            this.logger.error(`Failed to connect to Azure DevOps API: ${error.message}`);
            throw new InternalServerErrorException(`Failed to connect to Azure DevOps: ${error.message}`);
        }
    }

    async getBranchesForProject(): Promise<string[]> {
        if (!this.gitApi) {
            this.logger.error('Git API not initialized. Attempting to re-initialize...');
            await this.initializeAzureDevOpsConnection();
            if (!this.gitApi) {
                throw new InternalServerErrorException('Azure DevOps Git API is not available.');
            }
        }
        let arrayBranches: any[] = []

        try {
            const repositories = await this.gitApi.getRepositories(this.projectName);

            if (!repositories || repositories.length === 0) {
                this.logger.warn(`No repositories found in project: ${this.projectName}`);
                throw new NotFoundException(`No repositories found in project: ${this.projectName}`);
            }

            if (repositories.length >= 0) {
                for (let indexRepo = 0; indexRepo < 1; indexRepo++) {
                    const repo = repositories[indexRepo];
                    const repositoryId = repo.id;

                    if (!repositoryId) {
                        this.logger.error('First repository has no ID. This should not happen.');
                        throw new InternalServerErrorException('Repository ID not found.');
                    }

                    const branchRefs = await this.gitApi.getRefs(repositoryId, this.projectName, 'heads', true, true);

                    for (let indexBranch = 0; indexBranch < branchRefs.length; indexBranch++) {
                        const branch = branchRefs[indexBranch];

                        arrayBranches.push({
                            repoName: repo.name,
                            branchName: branch.name?.replace('refs/heads/', ''),
                            autor: branch.creator?.displayName,
                            isLocked: branch.isLocked || false,
                            isLockedBy: branch.isLockedBy?.displayName || 'Ninguno'
                        });
                        // arrayBranches.push(branch);
                    }
                }
            }
            return arrayBranches;
        } catch (error) {
            this.logger.error(`Error fetching branches for project ${this.projectName}: ${error.message}`);
            if (error instanceof NotFoundException) {
                throw error;
            }
            throw new InternalServerErrorException(`Failed to fetch branches: ${error.message}`);
        }
    }
}