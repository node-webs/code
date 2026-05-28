import express, { Express } from 'express';

// npm install --save express
// npm install -D @types/express ts-node typescript @types/node nodemon

// git worktree add -b petcom ../petcom
// git worktree add -b analyze ../analyze

const app: Express = express();
app.set("port", process.env.PORT || 3000);

app.get('/', (req, res) => {
    res.send('Web Page');
});

app.listen(app.get('port'), () => {
    console.log(`http://localhost:${app.get('port')}`);
});