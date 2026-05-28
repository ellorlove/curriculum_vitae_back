const fs = require('fs').promises
const constants = require('fs').constants

const path = `${process.cwd()}/src/data`

const controller = {
    getGeneralInfo : async (req, res) => {

        const dirs = (await fs.readdir(path, { withFileTypes: true }))
            .filter(item => item.isDirectory())
            .map(({name}) => name)

        const items = []
        for(const id of dirs){
            const infoPath = `${path}/${id}/info.json`
            try{
                await fs.access(infoPath, constants.R_OK)
                const data = JSON.parse(await fs.readFile(infoPath))
                
                const fullUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`
                items.push({
                    id,
                    name : data.name,
                    position : data.position,
                    location : data.location,
                    url : `${fullUrl}/${id}`
                })
            }
            catch(err){
                console.log(`Profile '${id}' is not valid`)
            }
        }

        res.send(items)
    },
    getInfo : async (req, res) => {

        const id = req.params.id
        const profilePath = `${path}/${id}`

        const response = {id}

        try{

            //Profile folder existing
            try{
                const stats = await fs.stat(profilePath);
            }catch(err) {
                res.status(404).send(`  Profile '${id}' is not found!`)
                return
            }

            //Reading info
            try{
                const info = JSON.parse(await fs.readFile(`${profilePath}/info.json`))
                response.info = info
            }catch(err){
                throw new Error(`Profile '${id}' info is flawed`)
            }

            //Find all files and form new queries
            const fullUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`
            const urls = Object.fromEntries((await fs.readdir(profilePath, { withFileTypes: true }))
                .map(({name}) => name.split('.')[0])
                .filter(item => item !== 'info')
                .map(item => [item, `${fullUrl}/${item}`])
            )

            response.urls = urls

        }catch(err){
            res.status(500).send(err.message)
            return
        }

        res.send(response)
    },
    getAvatar : async (req, res) => {
        const id = req.params.id
        const filePath = `${path}/${id}/avatar.jpg`
        try{
            await fs.access(filePath, constants.R_OK)
            res.sendFile(filePath)
        }catch(err){
            res.status(404).send('Profile is not found!')
        }
    },
    getSecificInfo : async (req, res, type) => {
    
        const id = req.params.id
        const filePath = `${path}/${id}/${type}.json`
        console.log(filePath)

        try{

            //Reading info
            try{
                const summary = JSON.parse(await fs.readFile(filePath))
                res.send(summary)
            }catch(err){
                throw new Error(`Profile '${id}' ${type} is flawed`)
            }

        }catch(err){
            res.status(500).send(err.message)
        }
    }
}

module.exports = controller