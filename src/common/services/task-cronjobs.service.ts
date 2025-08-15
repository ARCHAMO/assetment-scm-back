import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression, SchedulerRegistry } from "@nestjs/schedule";

@Injectable()
export class TaskCronJobsService {

    private readonly logger = new Logger(TaskCronJobsService.name);

    constructor(
        private readonly _schedulerRegistry: SchedulerRegistry,
        // private readonly _orderToSalesReceiptService: OrderToSalesReceiptService,
    ) {
        this._schedulerRegistry.addCronJob('order-to-sales', this.orderToSalesReceiptPlanner.bind(this));
    }

    /**
     * Convertir las ordenes en ticket de producción
     */
    @Cron(CronExpression.EVERY_5_SECONDS, { disabled: true })
    async orderToSalesReceiptPlanner() {
        // this._orderToSalesReceiptService.orderToSalesReceipt();
    }
}