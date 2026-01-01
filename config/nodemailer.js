import nodemailer from 'nodemailer';
import { EMAIL_PASSWORD } from './env.js';


export const accountEmail = 'arhumfaysal07@gmail.com';
const transporter = nodemailer.createTransport( 
        {
        host: "smtp.gmail.com",
        secure: true,
        auth: {
            user: accountEmail,
            pass: EMAIL_PASSWORD
        }
    }
)

export default transporter;