import { Controller, Get } from '@nestjs/common';
import { AzureDevopsService } from './azure-devops.service';

@Controller('api/branches')
export class AzureDevopsController {
    constructor(private readonly azureDevopsService: AzureDevopsService) { }

    @Get()
    async getBranches(): Promise<string[]> {
        return this.azureDevopsService.getBranchesForProject();
    }
}