import express from 'express';
import routes from './routes';
import cors from 'cors';

function createApp() {
    const app = express();

    app.use(express.json());

    app.use('/api', routes);

    const corsOptions = {
        origin: "http://georgelucas.system.com",
        methods: ["GET"]
    }

    app.use(cors(corsOptions))

    return app;
}

export default createApp;
