import { Injectable } from "@nestjs/common";
import { MailerService } from "@nestjs-modules/mailer";
import { UserResponseDto } from "src/security-access/users/dto/user-response.dto";

@Injectable()
export class GeneralNotificationService {

    constructor(
        private readonly _nodeMailerService: MailerService,
    ) { }

    async sendMail(toMail: Array<string> = [], subject: string, bodyMailTemplate: string, bodyTextPlain: string = ''): Promise<boolean> {
        const objectSendMail = {
            to: toMail.join(','),
            from: process.env.EMAIL_APP,
            subject: subject,
            text: bodyTextPlain,
            html: bodyMailTemplate
        }
        try {
            this._nodeMailerService.sendMail(objectSendMail);
        } catch (error) {
            return false
        }
        return true;
    }

    async sendMailNewUser(userCreate: UserResponseDto, passwordTemp: string) {
        // Se envía correo de confirmación de creacion de cliente y Usuario Propietario
        const subJect = 'Bienvenido al integrador de API GlobalFlex';

        const template = `<h1>Bienvenido al integrador de APIs de Global Flex.</h1>
      <p>Con este sistema odra realizar las integraciones de información entre las diferentes aplicaciones.</p>
      <p>Este correo le da la bienvenida a su espacio de trabajo, para acceder utilice este enlace. <a href="${process.env.URL_BASE_APP}">Ir a la aplicación</a></p>
      <p>Sus credenciales temporales son.</p>
      <p>Usuario: ${userCreate.email}</p>
      <p>Contraseña: ${passwordTemp}</p>
      `;

        this.sendMail(
            [userCreate.email],
            subJect,
            template
        );
    }

    async sendMailRecoveryPassword(userCreate: UserResponseDto, passwordTemp: string) {
        const subJect = 'Recuperación de contraseña integrador de API GlobalFlex';

        const template = `<p>Su nueva contraseña es: ${passwordTemp}</p>
      `;

        this.sendMail(
            [userCreate.email],
            subJect,
            template
        );
    }

    async sendMailCodeForPayment(email: string, generatedCode: string) {
        // Se envía correo de confirmación de creacion de cliente y Usuario Propietario
        const subJect = 'Codigo de verificacion para pago a tercero';

        const template = `<h1>Utiliza este codigo para poder realizar el pago.</h1>
      <p>Codigo: ${generatedCode}</p>
      `;

        this.sendMail(
            [email],
            subJect,
            template
        );
    }

}