import { Injectable } from "@nestjs/common";
import * as bcryptjs from "bcryptjs";
import { faker } from '@faker-js/faker';
import { AggregatePaginateResult } from "mongoose";
import { ErrorManager } from "@UTILS/error.manager";
import * as fs from 'fs';
import * as path from 'path';
import { plainToInstance } from "class-transformer";

@Injectable()
export class UtilService {

    private readonly config: any;

    constructor(
    ) { }

    /**
     * Convierte un schema a un objeto DTO
     * @param document 
     * @param dtoClass 
     * @returns 
     */
    async convertSchemaToObjectDto<T>(document: any, dtoClass: new () => T): Promise<T> {
        try {
            if (document === null) {
                return null;
            }

            const dtoInstance = new dtoClass();

            const filesColumns = document.schema === undefined ? document : document.schema.paths

            Object.keys(filesColumns).forEach((field) => {
                if (document[field] !== undefined && document[field] !== null) {
                    if (field === '_id') {
                        Object.assign(dtoInstance, { _id: document._id.toString() });
                    } else if (filesColumns[field].instance === 'ObjectId') {
                        Object.assign(dtoInstance, { [field]: document[field].toString() });
                    } else {
                        Object.assign(dtoInstance, { [field]: document[field] });
                    }
                }
            });

            return dtoInstance;

        } catch (error) {
            throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: error.message });
        }
    }

    async convertSchemaArrayOneToObjectDto<T>(document: any, dtoClass: new () => T): Promise<T> {
        try {
            if (document === null) {
                return null;
            }

            let dtoInstance = new dtoClass();

            if (document.docs.length === 0) {
                return dtoInstance;
            }

            if (document.docs.length === 1) {
                dtoInstance = new dtoClass();
                const doc = document.docs[0];
                Object.keys(doc).forEach((field) => {
                    if (doc[field] !== undefined && doc[field] !== null) {
                        if (field === '_id') {
                            Object.assign(dtoInstance, { _id: doc._id.toString() });
                        } else if (doc[field].instance === 'ObjectId') {
                            Object.assign(dtoInstance, { [field]: doc[field].toString() });
                        } else {
                            Object.assign(dtoInstance, { [field]: doc[field] });
                        }
                    }
                });
                return dtoInstance;
            }
        } catch (error) {
            throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', conse: 10, message: error.message });
        }
    }

    /**
     * 
     * @param document Convierte un array de schema con pagination a un array de dto
     * @param dtoClass 
     * @returns 
     */
    async convertSchemaToArrayPaginateDto<T>(document: any, dtoClass: new () => T): Promise<AggregatePaginateResult<T>> {
        if (document === null) {
            return null;
        }

        const dtoArray = document.docs.map((doc) => {
            const dtoInstance = new dtoClass();

            Object.keys(doc.schema.paths).forEach((field) => {
                if (doc[field] !== undefined && doc[field] !== null) {
                    if (field === '_id') {
                        Object.assign(dtoInstance, { _id: doc._id.toString() });
                    } else if (doc.schema.paths[field].instance === 'ObjectId') {
                        Object.assign(dtoInstance, { [field]: doc[field].toString() });
                    } else {
                        Object.assign(dtoInstance, { [field]: doc[field] });
                    }
                }
            });

            return dtoInstance;
        });

        return {
            docs: dtoArray,
            totalDocs: document.totalDocs,
            page: document.page,
            limit: document.limit,
            totalPages: document.totalPages,
            nextPage: document.nextPage,
            prevPage: document.prevPage,
            hasNextPage: document.hasNext,
            hasPrevPage: document.hasPrev,
            pagingCounter: document.pagingCounter,
            offset: 0
        };
    }

    /**
     * Convierte Array de schema a un array de DTO
     * @param document 
     * @param dtoClass 
     * @returns 
     */
    async convertSchemaArrayToArrayDto<T>(document: any[], dtoClass: new () => T): Promise<T[]> {
        if (document === null) {
            return null;
        }

        const dtoArray = document.map((document) => {
            const dtoInstance = new dtoClass();

            Object.keys(document.schema.paths).forEach((field) => {
                if (document[field] !== undefined && document[field] !== null) {
                    if (field === '_id') {
                        Object.assign(dtoInstance, { _id: document._id.toString() });
                    } else if (document.schema.paths[field].instance === 'ObjectId') {
                        Object.assign(dtoInstance, { [field]: document[field].toString() });
                    } else {
                        Object.assign(dtoInstance, { [field]: document[field] });
                    }
                }
            });

            return dtoInstance;
        });

        return dtoArray;
    }

    convertSchemaObjectToDtoObject<T>(dtoClass: new () => T, sourceObject: any): T {
        // plainToInstance de class-transformer es excelente para esto.
        // Ignora automáticamente las propiedades que no están definidas en el dtoClass.
        return plainToInstance(dtoClass, sourceObject, {
            excludeExtraneousValues: true, // Esto es clave: solo incluye propiedades con @Expose() en el DTO
        });
    }

    async encryptString(cadena: string): Promise<string> {
        return await bcryptjs.hash(cadena, 10);
    }

    async compareEncrypt(cadena: string, hashString: string): Promise<boolean> {
        return await bcryptjs.compare(cadena, hashString);
    }

    async passwordNewCustomerGeneration(): Promise<string> {
        return faker.internet.password({ length: 10 });
    }

    async setGeneralFindConditions(requestCondition: any): Promise<any> {
        const responseConditions: any = {};
        if (requestCondition.status !== undefined && requestCondition.status !== '') {
            responseConditions["status"] = requestCondition.status;
        }

        if (requestCondition.customer_id !== undefined && requestCondition.customer_id !== '') {
            responseConditions["customer_id"] = requestCondition.customer_id;
        }

        return responseConditions;
    }

    cloneObject(object: any) {
        return JSON.parse(JSON.stringify(object));
    }

    async getJsonData(filePath: string, fileName: string) {
        const fullPath = path.join(filePath, fileName);
        try {
            const data = await fs.promises.readFile(fullPath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            console.error('Error al leer el archivo JSON:', error);
            throw new Error('Error al leer el archivo JSON');
        }
    }

    async getDiffBetweenArray<T>(arrayA: T[], arrayB: T[], property: string): Promise<T[]> {
        // Crear un conjunto (Set) de los identificadores en A para una búsqueda más rápida
        const idsEnA = new Set(arrayA.map(obj => obj[property]));

        // Filtrar los elementos de B que no estén en el conjunto de identificadores de A
        const arrayC = arrayB.filter(obj => !idsEnA.has(obj[property]));

        return arrayC;
    }

    async generateRandomCode(length: number = 6) {
        const characters = '0123456789';
        let result = '';
        const charactersLength = characters.length;
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }
}