import { app } from "./index.js"

const PORT = Number(process.env.PORT);

app.get('/', (req, res) => {
    res.send('testtest')
})

app.listen(PORT, () => {
    console.log(`Server up and running on port: ${PORT}`)
})