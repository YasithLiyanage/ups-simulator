import React, { useState } from 'react';

export default function CorrectedUPSCircuit() {
    const [mainPowerOn, setMainPowerOn] = useState(true);
    const [batteryCharge, setBatteryCharge] = useState(100);

    const mainVoltage = mainPowerOn ? 12.0 : 0.0;
    const batteryVoltage = 9.0 + (batteryCharge / 100) * 3.0; // Max 12V
    const d1DiodeDrop = 0.3; // Schottky diode
    const d2DiodeDrop = 0.7; // Regular diode

    const d1Output = mainPowerOn ? (mainVoltage - d1DiodeDrop) : 0;
    const d2Output = batteryVoltage - d2DiodeDrop;
    const junctionVoltage = Math.max(d1Output, d2Output);

    const d1Conducting = mainPowerOn && (d1Output >= d2Output - 0.1);
    const d2Conducting = !mainPowerOn;

    return (
        <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6 overflow-auto">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold text-center mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-pulse">Router UPS with Hybrid Diode Configuration</h1>
                <p className="text-center text-gray-700 mb-2 text-lg font-medium">Optimal Solution - Schottky + Regular Diodes</p>
                <p className="text-center text-sm font-semibold text-green-600 mb-8 px-4 py-2 bg-green-50 rounded-full inline-block">D1: Schottky (0.3V) | D2: Regular 1N5408 (0.7V) | Battery Max: 12V</p>

                <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex flex-col items-center justify-center p-8 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 transition-all duration-300 shadow-md">
                            <span className="text-2xl font-bold text-gray-800 mb-6">Main Power</span>
                            <div className="flex flex-col items-center gap-4">
                                <button
                                    onClick={() => setMainPowerOn(!mainPowerOn)}
                                    className="relative inline-flex h-20 w-40 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-offset-4 focus:ring-blue-300"
                                    style={{
                                        backgroundColor: mainPowerOn ? '#22c55e' : '#ef4444',
                                        boxShadow: mainPowerOn
                                            ? '0 6px 16px rgba(34, 197, 94, 0.5), inset 0 2px 6px rgba(0,0,0,0.2)'
                                            : '0 6px 16px rgba(239, 68, 68, 0.5), inset 0 2px 6px rgba(0,0,0,0.2)'
                                    }}
                                >
                                    {/* ON label */}
                                    <span className={`absolute left-5 text-xl font-bold transition-opacity duration-300 ${mainPowerOn ? 'opacity-100 text-white' : 'opacity-0'
                                        }`}>
                                        ON
                                    </span>

                                    {/* OFF label */}
                                    <span className={`absolute right-4 text-xl font-bold transition-opacity duration-300 ${!mainPowerOn ? 'opacity-100 text-white' : 'opacity-0'
                                        }`}>
                                        OFF
                                    </span>

                                    {/* Slider knob */}
                                    <span
                                        className={`inline-block h-16 w-16 transform rounded-full bg-white shadow-xl transition-transform duration-300 ease-in-out border-4 border-gray-100 ${mainPowerOn ? 'translate-x-22' : 'translate-x-2'
                                            }`}
                                        style={{
                                            transform: mainPowerOn ? 'translateX(5.5rem)' : 'translateX(0.5rem)',
                                            boxShadow: '0 4px 10px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.8)'
                                        }}
                                    />
                                </button>
                                <span className={`text-3xl font-bold mt-4 transition-colors duration-300 ${mainPowerOn ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {mainPowerOn ? 'ENABLED' : 'DISABLED'}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-orange-50 to-yellow-50 hover:from-orange-100 hover:to-yellow-100 transition-all duration-300">
                            <span className="text-lg font-bold text-gray-800">Battery: <span className="text-orange-600">{batteryCharge}%</span></span>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={batteryCharge}
                                onChange={(e) => setBatteryCharge(Number(e.target.value))}
                                className="w-48 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500 hover:accent-orange-600 transition-all"
                                style={{
                                    background: `linear-gradient(to right, rgb(249 115 22) 0%, rgb(249 115 22) ${batteryCharge}%, rgb(229 231 235) ${batteryCharge}%, rgb(229 231 235) 100%)`
                                }}
                            />
                            <span className="text-lg font-bold text-orange-600 min-w-[60px] text-right">{batteryVoltage.toFixed(1)}V</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border border-gray-200/50 hover:shadow-3xl transition-all duration-300">

                    <svg viewBox="0 0 1200 600" className="w-full">
                        <rect width="1200" height="600" fill="#f8f9fa" />

                        <g>
                            <rect x="50" y="150" width="120" height="80"
                                fill={mainPowerOn ? "#4caf50" : "#e0e0e0"}
                                stroke="#000" strokeWidth="2" />
                            <text x="110" y="185" textAnchor="middle" fontSize="14" fontWeight="bold">12V PSU</text>
                            <text x="110" y="205" textAnchor="middle" fontSize="16" fontWeight="bold"
                                fill={mainPowerOn ? "#fff" : "#666"}>{mainVoltage.toFixed(1)}V</text>
                            <circle cx="170" cy="170" r="4" fill={mainPowerOn ? "red" : "#999"} />
                        </g>

                        <line x1="170" y1="170" x2="250" y2="170" stroke={mainPowerOn ? "red" : "#ccc"} strokeWidth="3" />
                        <circle cx="250" cy="170" r="5" fill={mainPowerOn ? "red" : "#ccc"} />
                        <line x1="250" y1="170" x2="250" y2="300" stroke={mainPowerOn ? "red" : "#ccc"} strokeWidth="2" />
                        <text x="260" y="240" fontSize="10" fill={mainPowerOn ? "red" : "#999"}>Charging</text>

                        <line x1="250" y1="170" x2="340" y2="170" stroke={mainPowerOn ? "red" : "#ccc"} strokeWidth="3" />

                        <g>
                            <polygon points="340,170 400,150 400,190"
                                fill={d1Conducting ? "#4caf50" : "white"}
                                stroke="#000" strokeWidth="2" />
                            <line x1="400" y1="145" x2="400" y2="195" stroke="#000" strokeWidth="3" />
                            <text x="370" y="135" textAnchor="middle" fontSize="14" fontWeight="bold">D1</text>
                            <text x="370" y="220" textAnchor="middle" fontSize="11">Schottky</text>
                            <text x="370" y="235" textAnchor="middle" fontSize="10">
                                {d1Conducting ? "CONDUCTS" : "BLOCKED"}
                            </text>
                            <text x="300" y="155" fontSize="12" fontWeight="bold" fill="red">
                                {mainVoltage.toFixed(1)}V
                            </text>
                            <text x="410" y="155" fontSize="12" fontWeight="bold"
                                fill={d1Conducting ? "green" : "#999"}>
                                {d1Output.toFixed(1)}V
                            </text>
                        </g>

                        <g>
                            <rect x="50" y="350" width="160" height="100" fill="#ff9800" stroke="#000" strokeWidth="2" />
                            <text x="130" y="390" textAnchor="middle" fontSize="14" fontWeight="bold">3S Battery</text>
                            <text x="130" y="415" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">
                                {batteryVoltage.toFixed(1)}V
                            </text>
                            <text x="130" y="435" textAnchor="middle" fontSize="11" fill="white">
                                {batteryCharge}% charged
                            </text>
                            <circle cx="210" cy="370" r="4" fill="red" />
                        </g>

                        <g>
                            <rect x="250" y="300" width="120" height="100" fill="#4caf50" stroke="#000" strokeWidth="2" />
                            <text x="310" y="340" textAnchor="middle" fontSize="13" fontWeight="bold" fill="white">3S BMS</text>
                            <circle cx="260" cy="350" r="4" fill="red" />
                            <circle cx="360" cy="350" r="4" fill="red" />
                        </g>

                        <line x1="210" y1="370" x2="260" y2="350" stroke="red" strokeWidth="2" />
                        <line x1="360" y1="350" x2="440" y2="350" stroke="red" strokeWidth="3" />

                        <g>
                            <polygon points="440,350 500,330 500,370"
                                fill={d2Conducting ? "#4caf50" : "white"}
                                stroke="#000" strokeWidth="2" />
                            <line x1="500" y1="325" x2="500" y2="375" stroke="#000" strokeWidth="3" />
                            <text x="470" y="315" textAnchor="middle" fontSize="14" fontWeight="bold">D2</text>
                            <text x="470" y="400" textAnchor="middle" fontSize="11">1N5408</text>
                            <text x="470" y="415" textAnchor="middle" fontSize="10">
                                {d2Conducting ? "CONDUCTS" : "BLOCKED"}
                            </text>
                            <text x="400" y="335" fontSize="12" fontWeight="bold" fill="red">
                                {batteryVoltage.toFixed(1)}V
                            </text>
                            <text x="510" y="335" fontSize="12" fontWeight="bold"
                                fill={d2Conducting ? "green" : "#999"}>
                                {d2Output.toFixed(1)}V
                            </text>
                        </g>

                        <line x1="400" y1="170" x2="550" y2="170" stroke={d1Conducting ? "red" : "#ccc"} strokeWidth="3" />
                        <line x1="500" y1="350" x2="550" y2="350" stroke={d2Conducting ? "red" : "#ccc"} strokeWidth="3" />
                        <line x1="550" y1="170" x2="550" y2="350" stroke="red" strokeWidth="3" />
                        <circle cx="550" cy="260" r="8" fill="red" stroke="#000" strokeWidth="2" />
                        <text x="570" y="255" fontSize="13" fontWeight="bold">Junction</text>
                        <text x="570" y="275" fontSize="15" fontWeight="bold" fill="red">
                            {junctionVoltage.toFixed(1)}V
                        </text>

                        <g>
                            <rect x="650" y="210" width="160" height="100" fill="#2196f3" stroke="#000" strokeWidth="2" />
                            <text x="730" y="245" textAnchor="middle" fontSize="14" fontWeight="bold" fill="white">MT3608</text>
                            <text x="730" y="265" textAnchor="middle" fontSize="12" fill="white">Boost to 12V</text>
                            <circle cx="660" cy="260" r="4" fill="red" />
                            <circle cx="800" cy="260" r="4" fill="red" />
                        </g>

                        <line x1="550" y1="260" x2="660" y2="260" stroke="red" strokeWidth="3" />
                        <line x1="800" y1="260" x2="900" y2="260" stroke="red" strokeWidth="3" />

                        <g>
                            <rect x="900" y="220" width="140" height="80" fill="#9c27b0" stroke="#000" strokeWidth="2" />
                            <text x="970" y="255" textAnchor="middle" fontSize="15" fontWeight="bold" fill="white">ROUTER</text>
                            <text x="970" y="275" textAnchor="middle" fontSize="12" fill="white">12V Input</text>
                            <circle cx="910" cy="260" r="4" fill="red" />
                        </g>

                        <line x1="50" y1="520" x2="1100" y2="520" stroke="black" strokeWidth="3" />
                        <text x="575" y="540" textAnchor="middle" fontSize="12" fontWeight="bold">COMMON GROUND</text>
                    </svg>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className={`rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300 ${d1Conducting ? 'bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-400 shadow-green-200' : 'bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-gray-300'
                        }`}>
                        <h3 className="text-xl font-bold mb-3">Main Power Path</h3>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span>Input:</span>
                                <span className="font-bold">{mainVoltage.toFixed(1)}V</span>
                            </div>
                            <div className="flex justify-between">
                                <span>After D1 (0.3V Schottky):</span>
                                <span className="font-bold text-green-600">{d1Output.toFixed(1)}V</span>
                            </div>
                            <div className="mt-3 p-2 bg-white rounded">
                                <p className="text-sm font-semibold">
                                    {d1Conducting ? 'Active - powering router' : 'Inactive'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={`rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300 ${d2Conducting ? 'bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-400 shadow-orange-200' : 'bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-gray-300'
                        }`}>
                        <h3 className="text-xl font-bold mb-3">Battery Path</h3>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span>Battery:</span>
                                <span className="font-bold">{batteryVoltage.toFixed(1)}V</span>
                            </div>
                            <div className="flex justify-between">
                                <span>After D2 (0.7V Regular):</span>
                                <span className="font-bold text-orange-600">{d2Output.toFixed(1)}V</span>
                            </div>
                            <div className="mt-3 p-2 bg-white rounded">
                                <p className="text-sm font-semibold">
                                    {d2Conducting ? 'Active - backup mode' : 'Blocked - no drain'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 via-purple-100 to-blue-50 border-4 border-purple-400 rounded-2xl shadow-2xl p-8 mb-8 hover:shadow-purple-300 transition-all duration-300">
                    <h2 className="text-2xl font-bold mb-4 text-purple-800">Why Hybrid Diodes Are Optimal</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="bg-green-50 p-4 rounded border-2 border-green-400">
                            <h4 className="font-bold text-green-700 mb-2">Advantages</h4>
                            <ul className="text-sm space-y-2 list-disc list-inside">
                                <li>D1 Schottky: Lower voltage drop (0.3V) = better efficiency</li>
                                <li>D2 Regular: Larger drop (0.7V) prevents backfeed</li>
                                <li>No buck converter needed - simpler circuit</li>
                                <li>Battery capped at 12V ensures D1 always wins</li>
                                <li>Best of both worlds: efficiency + isolation</li>
                            </ul>
                        </div>

                        <div className="bg-orange-50 p-4 rounded border-2 border-orange-400">
                            <h4 className="font-bold text-orange-700 mb-2">Key Requirements</h4>
                            <ul className="text-sm space-y-2 list-disc list-inside">
                                <li>Battery voltage MUST be ≤12V (not 12.6V)</li>
                                <li>Use BMS with 12V charging cutoff</li>
                                <li>Or use 3S LiFePO4 (9.9-10.8V nominal)</li>
                            </ul>
                            <p className="mt-2 text-xs">This ensures D1 always has higher output voltage</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border-2 border-blue-300 mb-4">
                        <h3 className="text-lg font-bold mb-3 text-blue-700">Voltage Analysis</h3>
                        <table className="w-full text-sm">
                            <thead className="bg-blue-100">
                                <tr>
                                    <th className="border border-blue-300 px-2 py-2 text-left">Scenario</th>
                                    <th className="border border-blue-300 px-2 py-2">Main (D1)</th>
                                    <th className="border border-blue-300 px-2 py-2">Battery (D2)</th>
                                    <th className="border border-blue-300 px-2 py-2">Result</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="bg-green-50">
                                    <td className="border border-blue-200 px-2 py-2">Empty Battery (9V)</td>
                                    <td className="border border-blue-200 px-2 py-2">11.7V</td>
                                    <td className="border border-blue-200 px-2 py-2">8.3V</td>
                                    <td className="border border-blue-200 px-2 py-2">Main wins +3.4V</td>
                                </tr>
                                <tr className="bg-green-50">
                                    <td className="border border-blue-200 px-2 py-2">Half Charge (10.5V)</td>
                                    <td className="border border-blue-200 px-2 py-2">11.7V</td>
                                    <td className="border border-blue-200 px-2 py-2">9.8V</td>
                                    <td className="border border-blue-200 px-2 py-2">Main wins +1.9V</td>
                                </tr>
                                <tr className="bg-green-50">
                                    <td className="border border-blue-200 px-2 py-2">Full Charge (12V MAX)</td>
                                    <td className="border border-blue-200 px-2 py-2">11.7V</td>
                                    <td className="border border-blue-200 px-2 py-2">11.3V</td>
                                    <td className="border border-blue-200 px-2 py-2">Main wins +0.4V ✅</td>
                                </tr>
                                <tr className="bg-orange-50">
                                    <td className="border border-blue-200 px-2 py-2">Main Power OFF</td>
                                    <td className="border border-blue-200 px-2 py-2">0V</td>
                                    <td className="border border-blue-200 px-2 py-2">8.3-11.9V</td>
                                    <td className="border border-blue-200 px-2 py-2">Battery takes over</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="bg-yellow-50 border-2 border-yellow-400 rounded p-4 mb-4">
                        <h3 className="text-lg font-bold mb-2">The Math - Hybrid Solution</h3>
                        <div className="font-mono text-sm bg-white p-3 rounded">
                            <p>Main: 12.0V - 0.3V (Schottky) = <span className="text-green-600 font-bold">11.7V</span> at junction</p>
                            <p>Battery (max): 12.0V - 0.7V (Regular) = <span className="text-orange-600 font-bold">11.3V</span> potential</p>
                            <p className="mt-2 text-green-600 font-bold">✅ Main wins by 0.4V margin</p>
                            <p className="text-green-600 font-bold">✅ D2 blocked - no battery backfeed</p>
                            <p className="text-blue-600 font-bold mt-2">✅ Higher efficiency than dual regular diodes (11.7V vs 11.3V)</p>
                        </div>
                    </div>

                    <div className="bg-blue-50 border-2 border-blue-400 rounded p-4">
                        <h3 className="text-lg font-bold mb-2">Bonus: Reverse Protection</h3>
                        <p className="text-sm mb-2">If you accidentally connect power backwards, the diode blocks it and protects your circuit!</p>
                    </div>
                </div>

                <div className="bg-white/90 backdrop-blur border-2 border-gray-300 rounded-2xl shadow-xl p-6 mb-8 hover:shadow-2xl transition-all duration-300">
                    <h3 className="text-lg font-bold mb-3">Component List</h3>
                    <table className="w-full text-sm">
                        <thead className="bg-gray-200">
                            <tr>
                                <th className="border border-gray-400 px-3 py-2 text-left">Component</th>
                                <th className="border border-gray-400 px-3 py-2 text-left">Part</th>
                                <th className="border border-gray-400 px-3 py-2">Qty</th>
                                <th className="border border-gray-400 px-3 py-2">Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="border border-gray-300 px-3 py-2">Schottky Diode (D1)</td>
                                <td className="border border-gray-300 px-3 py-2">1N5819 (1A) or 1N5822 (3A)</td>
                                <td className="border border-gray-300 px-3 py-2">1</td>
                                <td className="border border-gray-300 px-3 py-2">$0.30</td>
                            </tr>
                            <tr>
                                <td className="border border-gray-300 px-3 py-2">Regular Diode (D2)</td>
                                <td className="border border-gray-300 px-3 py-2">1N5408 (3A)</td>
                                <td className="border border-gray-300 px-3 py-2">1</td>
                                <td className="border border-gray-300 px-3 py-2">$0.10</td>
                            </tr>
                            <tr>
                                <td className="border border-gray-300 px-3 py-2">18650 cells</td>
                                <td className="border border-gray-300 px-3 py-2">2500-3500mAh</td>
                                <td className="border border-gray-300 px-3 py-2">3</td>
                                <td className="border border-gray-300 px-3 py-2">$12-18</td>
                            </tr>
                            <tr>
                                <td className="border border-gray-300 px-3 py-2">3S BMS</td>
                                <td className="border border-gray-300 px-3 py-2">10-15A</td>
                                <td className="border border-gray-300 px-3 py-2">1</td>
                                <td className="border border-gray-300 px-3 py-2">$2-3</td>
                            </tr>
                            <tr>
                                <td className="border border-gray-300 px-3 py-2">MT3608 Boost</td>
                                <td className="border border-gray-300 px-3 py-2">Module</td>
                                <td className="border border-gray-300 px-3 py-2">1</td>
                                <td className="border border-gray-300 px-3 py-2">$1-2</td>
                            </tr>
                            <tr>
                                <td className="border border-gray-300 px-3 py-2">12V PSU</td>
                                <td className="border border-gray-300 px-3 py-2">3A adapter</td>
                                <td className="border border-gray-300 px-3 py-2">1</td>
                                <td className="border border-gray-300 px-3 py-2">$5-8</td>
                            </tr>
                            <tr className="bg-green-100 font-bold">
                                <td className="border border-gray-400 px-3 py-2" colSpan={3}>TOTAL</td>
                                <td className="border border-gray-400 px-3 py-2">$20-31</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="bg-gradient-to-r from-green-100 via-green-50 to-blue-100 border-4 border-green-500 rounded-2xl shadow-2xl p-8 hover:shadow-green-300 transition-all duration-300">
                    <h3 className="text-2xl font-bold mb-3 text-green-800">✅ Optimal Solution: Hybrid Diode Configuration</h3>
                    <p className="mb-4">The best approach is using a Schottky diode for D1 (main path) and a regular diode for D2 (battery path), with battery voltage limited to 12V maximum.</p>
                    <ul className="space-y-2 list-disc list-inside">
                        <li><strong>Higher efficiency:</strong> 11.7V output vs 11.3V with dual regular diodes</li>
                        <li><strong>No backfeed risk:</strong> 0.4V margin ensures D1 always wins</li>
                        <li><strong>No buck converter needed:</strong> Simpler circuit design</li>
                        <li><strong>Low cost:</strong> Only $0.40 for both diodes</li>
                        <li><strong>Critical:</strong> Use BMS with 12V charge cutoff or LiFePO4 batteries</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
