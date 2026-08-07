import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import homeRoute from './src/routes/homeRoute';
import './src/database/index.js';

class App {
    constructor() {
        this.app = express();
        this.middlawares();
        this.routes();
    }
    middlawares() {
        this.app.use(express.urlencoded({ extended: true }));
        this.app.use(express.json());

    }
    routes() {
        this.app.use('/', homeRoute);
    }

}

export default new App().app;
