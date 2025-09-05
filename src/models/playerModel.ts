import { StatisticsModel } from "./statisticsModel";

export interface PlayerModel {
    id: number;
    name: string;
    team: string;
    nationality: string;
    position: string;
    statistics: StatisticsModel;
}
