import dotenv from 'dotenv'
dotenv.config({path:"./backend/.env"}) // without writting path will not read [(.env) file] if it is inside [(backend) file]
export const ENV = {
    PORT:process.env.PORT || 8001,
    DATABASE_URL:process.env.DATABASE_URL
}