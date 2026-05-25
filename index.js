const profileRouter = require('./src/router/profileRouter')
const express = require('express');
const cors = require('cors')
const app = express();

app.use(cors())

app.get('/', (req, res) => {
    res.send({routes : []})
})

app.use('/api', profileRouter)

const port = process.env.PORT || 3000
app.listen(port, () => console.log(`    Listening on port ${port}...`))