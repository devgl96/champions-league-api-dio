import { Router } from "express";
import * as PlayerController from "./controllers/playersController";
import * as TeamController from "./controllers/teamsController";

const routes = Router();

routes.get('/players', PlayerController.getPlayer);
routes.get('/players/:id', PlayerController.getPlayerById);

routes.post('/players', PlayerController.createPlayer);
routes.delete('/players/:id', PlayerController.deletePlayer);
routes.patch("/players/:id", PlayerController.updatePlayer);

routes.get("/teams", TeamController.getTeams);

export default routes;