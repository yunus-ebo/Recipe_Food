import cron from 'cron'
import https from 'https'

const job = new cron.CronJob("*/14 * * * *",function(){
    https.get(process.env.API_URL,(res) => {
        if(res.statusCode === 200) console.log("GET request is sent successfully")
            else console.log("GET request failed",res.statusCode)
    }).on("Error",(e) => console.log("Error while sending request",e))
})
export default job