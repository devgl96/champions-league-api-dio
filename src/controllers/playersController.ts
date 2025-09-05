import { Request, Response } from 'express';
import * as PlayerService from '../services/playersService';
import { noContent } from '../utils/httpHelper';
import { StatisticsModel } from '../models/statisticsModel';

export async function getPlayer(request: Request, response: Response) {
    const httpResponse = await PlayerService.getPlayerService();

    if (httpResponse) {
        return response.status(httpResponse.statusCode).json(httpResponse.body);
    }

}

export async function getPlayerById(request: Request, response: Response) {
    const { id } = request.params;
    const httpResponse = await PlayerService.getPlayerByIdService(id);

    if (httpResponse) {
        return response.status(httpResponse.statusCode).json(httpResponse.body);
    }
}

export async function createPlayer(request: Request, response: Response) {
    const bodyValue = request.body;
    const httpResponse = await PlayerService.createPlayerService(bodyValue);

    if (httpResponse) {
        return response.status(httpResponse.statusCode).json(httpResponse.body);
    }

}

export async function deletePlayer(request: Request, response: Response) {
    const { id } = request.params;
    const httpResponse = await PlayerService.deletePlayerByIdService(id);

    if (httpResponse) {
        return response.status(httpResponse.statusCode).json(httpResponse.body);
    }
}

export async function updatePlayer(request: Request, response: Response) {
    const { id } = request.params;
    const bodyValue: StatisticsModel = request.body;

    const httpResponse = await PlayerService.updatePlayerService(id, bodyValue);

    if (httpResponse) {
        return response.status(httpResponse.statusCode).json(httpResponse.body);
    }
}