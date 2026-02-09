
const app =  require('./src/app');
const connectTODB =  require('./src/config/database')

require('dotenv').config()
connectTODB()


app.listen(3000,()=>{
    console.log("server is running at port 3000")
})