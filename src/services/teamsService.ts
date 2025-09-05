import * as HttpResponse from "../utils/httpHelper";
import * as TeamRepository from "../repositories/teamsRepository";

export async function getTeamsService() {
    const data = await TeamRepository.findAllTeams();

    const response = HttpResponse.ok(data);

    return response;
}