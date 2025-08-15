export enum ELogMessageType {
    SIIGO_GET_CUSTOMER = 'Consulta de clientes en la plataforma de SIIGO por parámetros específicos',
    SIIGO_POST_PRODUCT = 'Creación de producto en la plataforma de SIIGO por medio de consumo de API',
    SIIGO_PUT_PRODUCT = 'Actualización de producto en la plataforma de SIIGO por medio de consumo de API',

    LABELTRAXX_GET_PRODUCT = 'Consulta de productos en la plataforma de LabelTraxx por medio de consumo de API',
    LABELTRAXX_POST_CUSTOMER = 'Creación de cliente en la plataforma de LabelTraxx por medio de consumo de API',
    LABELTRAXX_PUT_CUSTOMER = 'Actualización de cliente en la plataforma de LabelTraxx por medio de consumo de API',
}