import { PlayerModel } from "../models/playerModel";
import { StatisticsModel } from "../models/statisticsModel";

const database: PlayerModel[] = [
    {
        id: 1,
        name: 'Kylian Mbappé',
        team: 'Real Madrid',
        nationality: 'France',
        position: 'ST',
        statistics: { overall: 91, pace: 97, shooting: 90, passing: 80, dribbling: 92, defending: 36, physical: 78 }
    },
    {
        id: 2,
        name: 'Rodri',
        team: 'Manchester City',
        nationality: 'Spain',
        position: 'CDM',
        statistics: { overall: 91, pace: 66, shooting: 80, passing: 86, dribbling: 84, defending: 87, physical: 85 }
    },
    {
        id: 3,
        name: 'Erling Haaland',
        team: 'Manchester City',
        nationality: 'Norway',
        position: 'ST',
        statistics: { overall: 91, pace: 88, shooting: 92, passing: 70, dribbling: 81, defending: 45, physical: 88 }
    },
    {
        id: 4,
        name: 'Jude Bellingham',
        team: 'Real Madrid',
        nationality: 'England',
        position: 'CM',
        statistics: { overall: 90, pace: 80, shooting: 87, passing: 83, dribbling: 88, defending: 78, physical: 83 }
    },
    {
        id: 5,
        name: 'Vinícius Júnior',
        team: 'Real Madrid',
        nationality: 'Brazil',
        position: 'LW',
        statistics: { overall: 90, pace: 95, shooting: 84, passing: 81, dribbling: 91, defending: 29, physical: 69 }
    },
    {
        id: 6,
        name: 'Kevin De Bruyne',
        team: 'Manchester City',
        nationality: 'Belgium',
        position: 'CM',
        statistics: { overall: 90, pace: 67, shooting: 87, passing: 94, dribbling: 87, defending: 65, physical: 78 }
    },
    {
        id: 7,
        name: 'Harry Kane',
        team: 'Bayern Munich',
        nationality: 'England',
        position: 'ST',
        statistics: { overall: 90, pace: 70, shooting: 92, passing: 79, dribbling: 85, defending: 45, physical: 87 }
    },
    {
        id: 8,
        name: 'Martin Ødegaard',
        team: 'Arsenal',
        nationality: 'Norway',
        position: 'CM',
        statistics: { overall: 89, pace: 78, shooting: 85, passing: 88, dribbling: 89, defending: 50, physical: 71 }
    },
    {
        id: 9,
        name: 'Gianluigi Donnarumma',
        team: 'PSG',
        nationality: 'Italy',
        position: 'GK',
        statistics: { overall: 89, pace: 40, shooting: 30, passing: 60, dribbling: 30, defending: 89, physical: 78 }
    },
    {
        id: 10,
        name: 'Alisson',
        team: 'Liverpool',
        nationality: 'Brazil',
        position: 'GK',
        statistics: { overall: 89, pace: 42, shooting: 25, passing: 65, dribbling: 28, defending: 89, physical: 80 }
    },
    {
        id: 11,
        name: 'Thibaut Courtois',
        team: 'Real Madrid',
        nationality: 'Belgium',
        position: 'GK',
        statistics: { overall: 89, pace: 38, shooting: 20, passing: 60, dribbling: 25, defending: 89, physical: 82 }
    },
    {
        id: 12,
        name: 'Lautaro Martínez',
        team: 'Inter',
        nationality: 'Argentina',
        position: 'ST',
        statistics: { overall: 89, pace: 84, shooting: 90, passing: 75, dribbling: 86, defending: 45, physical: 80 }
    },
    {
        id: 13,
        name: 'Virgil van Dijk',
        team: 'Liverpool',
        nationality: 'Netherlands',
        position: 'CB',
        statistics: { overall: 89, pace: 75, shooting: 60, passing: 75, dribbling: 70, defending: 90, physical: 86 }
    },
    {
        id: 14,
        name: 'Marc-André ter Stegen',
        team: 'FC Barcelona',
        nationality: 'Germany',
        position: 'GK',
        statistics: { overall: 89, pace: 40, shooting: 25, passing: 70, dribbling: 30, defending: 89, physical: 80 }
    },
    {
        id: 15,
        name: 'Mohamed Salah',
        team: 'Liverpool',
        nationality: 'Egypt',
        position: 'RW',
        statistics: { overall: 89, pace: 88, shooting: 90, passing: 82, dribbling: 91, defending: 40, physical: 75 }
    },
    {
        id: 16,
        name: 'Phil Foden',
        team: 'Manchester City',
        nationality: 'England',
        position: 'RW',
        statistics: { overall: 88, pace: 85, shooting: 85, passing: 88, dribbling: 90, defending: 45, physical: 65 }
    },
    {
        id: 17,
        name: 'Lionel Messi',
        team: 'Inter Miami',
        nationality: 'Argentina',
        position: 'RW',
        statistics: { overall: 88, pace: 79, shooting: 85, passing: 87, dribbling: 92, defending: 33, physical: 64 }
    },
    {
        id: 18,
        name: 'Antoine Griezmann',
        team: 'Atletico Madrid',
        nationality: 'France',
        position: 'ST',
        statistics: { overall: 88, pace: 75, shooting: 86, passing: 85, dribbling: 88, defending: 58, physical: 75 }
    },
    {
        id: 19,
        name: 'Rúben Dias',
        team: 'Manchester City',
        nationality: 'Portugal',
        position: 'CB',
        statistics: { overall: 88, pace: 75, shooting: 60, passing: 75, dribbling: 70, defending: 88, physical: 85 }
    },
    {
        id: 20,
        name: 'Robert Lewandowski',
        team: 'FC Barcelona',
        nationality: 'Poland',
        position: 'ST',
        statistics: { overall: 88, pace: 70, shooting: 92, passing: 80, dribbling: 85, defending: 55, physical: 85 }
    },
    {
        id: 21,
        name: 'Federico Valverde',
        team: 'Real Madrid',
        nationality: 'Uruguay',
        position: 'CM',
        statistics: { overall: 88, pace: 85, shooting: 80, passing: 84, dribbling: 86, defending: 80, physical: 82 }
    },
    {
        id: 22,
        name: 'Ederson',
        team: 'Manchester City',
        nationality: 'Brazil',
        position: 'GK',
        statistics: { overall: 88, pace: 45, shooting: 30, passing: 91, dribbling: 35, defending: 88, physical: 78 }
    },
    {
        id: 23,
        name: 'Bernardo Silva',
        team: 'Manchester City',
        nationality: 'Portugal',
        position: 'CM',
        statistics: { overall: 88, pace: 80, shooting: 80, passing: 88, dribbling: 89, defending: 65, physical: 70 }
    },
    {
        id: 24,
        name: 'Jan Oblak',
        team: 'Atletico Madrid',
        nationality: 'Slovenia',
        position: 'GK',
        statistics: { overall: 88, pace: 40, shooting: 20, passing: 60, dribbling: 25, defending: 88, physical: 80 }
    },
    {
        id: 25,
        name: 'Antonio Rüdiger',
        team: 'Real Madrid',
        nationality: 'Germany',
        position: 'CB',
        statistics: { overall: 88, pace: 78, shooting: 60, passing: 75, dribbling: 70, defending: 88, physical: 87 }
    },
    {
        id: 26,
        name: 'Beth Mead',
        team: 'Arsenal',
        nationality: 'England',
        position: 'RW',
        statistics: { overall: 88, pace: 85, shooting: 84, passing: 87, dribbling: 88, defending: 55, physical: 70 }
    },
    {
        id: 27,
        name: 'Florian Wirtz',
        team: 'Bayer Leverkusen',
        nationality: 'Germany',
        position: 'CAM',
        statistics: { overall: 88, pace: 84, shooting: 85, passing: 88, dribbling: 90, defending: 60, physical: 73 }
    }
];

export async function findAllPlayers(): Promise<PlayerModel[]> {
    return database;
}

export async function findPlayerById(id: number): Promise<PlayerModel | null> {
    const player = database.find(player => player.id === id);
    return player || null;
}

export async function insertPlayer(player: PlayerModel) {
    database.push(player);
}

export async function deletePlayerById(id: number): Promise<PlayerModel | null> {
    const playerId = database.findIndex(player => player.id === id);

    if (playerId !== -1) {
        const deletePlayer = database.splice(playerId, 1);

        return deletePlayer[0];
    }

    return null;
}

export async function findAndModifyPlayer(id: number, statisticsBody: StatisticsModel): Promise<PlayerModel | null> {
    const playerId = database.findIndex(player => player.id === id);

    if (playerId !== -1) {
        database[playerId].statistics = statisticsBody;

        return database[playerId];
    }

    return null;
}