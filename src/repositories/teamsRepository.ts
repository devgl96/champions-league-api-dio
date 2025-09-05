import { TeamModel } from "../models/teamModel";
import fs from "node:fs";

export async function findAllTeams(): Promise<TeamModel[]> {
    const data = await fs.readFileSync("./src/data/teams.json", "utf-8");
    const teams: TeamModel[] = JSON.parse(data);

    return teams;
}