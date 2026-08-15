require('dotenv').config()
const express = require('express')
const app = express()
const db = require('./models')
const cors = require('cors')

app.use(express.json());
app.use(cors());


// routers
const postsRouter = require('./routes/posts')
app.use("/posts", postsRouter)



db.sequelize.sync().then(() => {
app.listen(3000, () =>
{
    console.log('servidor rodando na porta 3000')
});
})