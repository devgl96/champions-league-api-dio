import { Request, Response } from "express";
import * as TeamService from "../services/teamsService";

export async function getTeams( request: Request, response: Response) {
    const httpResponse = await TeamService.getTeamsService();

    if (httpResponse) {
        return response.status(httpResponse.statusCode).json(httpResponse.body);
    }
}