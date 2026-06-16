const express = require('express')
const app = express()

app.get('/', (req, res) => {
    let result = 0
    for(let i = 0; i < 1000000; i++) {
        result += i
    }
    res.send(`
        <html>
        <body style="background:#0f0f1a;color:white;
            text-align:center;padding:50px;font-family:Arial">
            <h1>🚀 HPA + VPA Demo</h1>
            <p>Result: ${result}</p>
            <p>Pod is working hard! 💪</p>
        </body>
        </html>
    `)
})

app.get('/health', (req, res) => {
    res.json({ status: 'healthy' })
})

app.listen(3000, () => {
    console.log('App running on port 3000')
})
