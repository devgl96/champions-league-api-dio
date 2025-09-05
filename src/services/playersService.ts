import { HttpResponseProps } from "../models/httpResponseModel";
import { PlayerModel } from "../models/playerModel";
import { StatisticsModel } from "../models/statisticsModel";
import * as PlayerRepository from "../repositories/playersRepository";
import * as HttpResponse from "../utils/httpHelper";

export async function getPlayerService(): Promise<HttpResponseProps> {
    const data = await PlayerRepository.findAllPlayers();


    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }

    return response;
}

export async function getPlayerByIdService(id: string): Promise<HttpResponseProps> {
    const data = await PlayerRepository.findPlayerById(Number(id));

    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }

    return response;
}

export async function createPlayerService(player: PlayerModel): Promise<HttpResponseProps> {
    let response = null;

    if (Object.keys(player).length !== 0) {
        await PlayerRepository.insertPlayer(player);

        response = await HttpResponse.created();
    } else {
        response = await HttpResponse.badRequest();
    }

    return response;
}

export async function deletePlayerByIdService(id: string): Promise<HttpResponseProps | null> {
    let response = null;

    if (id) {
        const deletePlayer = await PlayerRepository.deletePlayerById(Number(id));

        if (deletePlayer) {
            response = await HttpResponse.ok(deletePlayer);
        } else {
            response = await HttpResponse.notFound();
        }
    }

    return response;
}

export async function updatePlayerService(id: string, statistics: StatisticsModel) {
    const data = await PlayerRepository.findAndModifyPlayer(Number(id), statistics);

    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.badRequest();
    }

    return response;
}