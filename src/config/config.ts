import dotenv from 'dotenv';
import path from 'path';

dotenv.config({path: path.resolve(process.cwd(), 'src/config/.env')})

const config ={
    port: Number(process.env.PORT),
    jwt_secret: process.env.JWT_SECRET,
    refresh_secret: process.env.REFRESH_SECRET as string,
    database_url_pooled: process.env.DATABASE_URL_POOLED as string,
}

export default config;