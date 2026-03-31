import dotenv from 'dotenv'
dotenv.config()
export const ENV = {
    PORT:process.env.PORT || 8001,
    NODE_ENV:process.env.NODE_ENV,
    DATABASE_URL:process.env.DATABASE_URL
}
