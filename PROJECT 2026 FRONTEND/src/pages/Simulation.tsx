import { runSimulation } from "../services/simulationService";
import type { SimulationResult, Team } from "../types/teamTypes";
import React, { useState, useEffect } from "react";
import { app } from "../services/axios_client";

const Simulation = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [teamAId, setTeamAId] = useState("");
  const [teamBId, setTeamBId] = useState("");
  const [mapName, setMapName] = useState("mirage");
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);

  // 1. Csapatok betöltése az oldal megnyitásakor
  useEffect(() => {
    app
      .get("/teams")
      .then((res) => {
        setTeams(res.data);
      })
      .catch((err) => {
        console.error("Nem sikerült lekérni a csapatokat", err);
      });
  }, []);

  const maps = [
    "mirage",
    "inferno",
    "nuke",
    "anubis",
    "ancient",
    "dust2",
    "cache",
  ];

  // HTMLForm kell??
  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    
    if (!teamAId || !teamBId || !mapName) {
      alert("Kérlek válassz ki két csapatot és egy pályát!");
      return;
    }

    // JAVÍTVA: Ne játszhasson egy csapat saját maga ellen
    if (teamAId === teamBId) {
      alert("Két különböző csapatot válassz ki!");
      return;
    }

    setLoading(true);
    try {
      const res = await runSimulation(teamAId, teamBId, mapName);
      setResult(res);
    } catch (error) {
      console.error("Sikertelen szimuláció.", error);
      alert("Hiba történt a szimuláció futtatásakor!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-[80vh] gap-6 p-4">
      <form
        onSubmit={handleSubmit}
        className="fieldset bg-base-200 border-base-300 rounded-box w-96 border p-6 shadow-md"
      >
        <legend className="fieldset-legend text-lg font-bold">
          CS2 Custom Match Simulator
        </legend>

        <label className="label">1. Csapat (Hazai)</label>
        <select
          className="select select-bordered w-full mb-2"
          value={teamAId}
          onChange={(e) => setTeamAId(e.target.value)}
        >
          <option value="">Válassz csapatot...</option>
          {teams.map((team) => (
            <option key={team.id} value={team.id} disabled={team.id === teamBId}>
              {team.name} ({team.tag})
            </option>
          ))}
        </select>

        <label className="label">2. Csapat (Vendég)</label>
        <select
          className="select select-bordered w-full mb-2"
          value={teamBId}
          onChange={(e) => setTeamBId(e.target.value)}
        >
          <option value="">Válassz csapatot...</option>
          {teams.map((team) => (
            <option key={team.id} value={team.id} disabled={team.id === teamAId}>
              {team.name} ({team.tag})
            </option>
          ))}
        </select>

        <label className="label">Pálya</label>
        <select
          className="select select-bordered w-full mb-4"
          value={mapName}
          onChange={(e) => setMapName(e.target.value)}
        >
          {maps.map((m) => (
            <option key={m} value={m}>
              {m.toUpperCase()}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="btn btn-neutral w-full mt-2"
          disabled={loading}
        >
          {loading ? "Szimuláció folyamatban..." : "Szimuláció Indítása"}
        </button>
      </form>

      {/* Eredmény kártya */}
      {result && (
        <div className="bg-base-200 border border-base-300 rounded-box p-6 w-96 shadow-md">
          <h3 className="text-xl font-bold text-center mb-1">
            Eredmény ({result.map.toUpperCase()})
          </h3>
          
          {/* Hosszabbítás jelzése, ha volt */}
          {result.overtimes > 0 && (
            <p className="text-xs text-center text-warning font-semibold mb-2">
              🔥 {result.overtimes}x Overtime!
            </p>
          )}

          <div className="flex justify-between items-center my-4">
            <div className="text-center w-1/3">
              <p className="font-bold truncate">{result.teamA.name}</p>
              <p className="text-xs text-gray-400">
                Esély: {result.teamA.probability}
              </p>
              <p className="text-xs font-semibold">Odds: {result.teamA.odds}</p>
            </div>
            
            <div className="text-2xl font-black w-1/3 text-center">
              {result.result.score}
            </div>
            
            <div className="text-center w-1/3">
              <p className="font-bold truncate">{result.teamB.name}</p>
              <p className="text-xs text-gray-400">
                Esély: {result.teamB.probability}
              </p>
              <p className="text-xs font-semibold">Odds: {result.teamB.odds}</p>
            </div>
          </div>

          <div className="text-center mt-4 p-2 bg-neutral text-neutral-content rounded">
            Győztes: <span className="font-bold">{result.result.winnerName}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Simulation;
