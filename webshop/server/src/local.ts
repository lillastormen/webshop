import { app } from "./index.js"

const PORT = Number(process.env.PORT) || 3000;

app.get('/', (req, res) => {
    res.send('testtest')
})

app.listen(PORT, () => {
    console.log(`Server up and running on port: ${PORT}`)
})