import {app} from "./axios_client"
import type { SimulationResult } from "../types/teamTypes";

export const runSimulation = async(teamAId: string, teamBId: string, mapName: string): Promise<SimulationResult> =>{
    const resp = await app.post("/simulation/run", {teamAId, teamBId, mapName})
    return resp.data
}