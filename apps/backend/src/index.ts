import express from 'express'
import {USERNAME} from '@repo/common'
const app = express()

app.get('/' ,(req , res)=>{
    console.log('the username is : ' ,USERNAME)
    return res.json({
        message :"running fine !"
    })
})

app.listen(8000)