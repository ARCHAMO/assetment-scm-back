import { HttpException, HttpStatus } from '@nestjs/common';

export class ErrorManager extends Error {
    constructor({
        type,
        message,
        conse,
    }: {
        type: keyof typeof HttpStatus;
        message: string;
        messageDetails?: string;
        conse?: number;
    }) {
        const conseString = conse === undefined ? '' : `${conse} ::`;
        super(`${type} :: ${conseString} ${message}`);
    }

    public static createSignatureError(message: string, messageDetails: string = '') {
        const name = message.split(' :: ')[0];
        const msgError = message.split(' :: ')[1];
        if (name) {
            throw new HttpException(msgError, HttpStatus[name]);
        } else {
            throw new HttpException(msgError, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}

export enum EErrors {
    GENERIC_DATABASE = 'Error interno al momento de registrar en base de datos.',
}