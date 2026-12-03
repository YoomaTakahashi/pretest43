const mysql = require('mysql2')
const db = mysql.createPool({
    host:'mysql',
    user:'root',
    password:'1234',
    database:'pretest43',
    allowPublicKeyRetrieval:'true'
})
module.exports = db.promise()