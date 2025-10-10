/**
 * Global Economic Indicators Dataset
 * Realistic economic data for 120 countries
 * Properties: GDP per capita, growth rate, development index, trade volume
 */

export const economicData = {
  "type": "FeatureCollection",
  "features": [
    // North America
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-95.7129, 37.0902] }, "properties": { "country": "United States", "code": "US", "gdpPerCapita": 76398, "growthRate": 2.1, "developmentIndex": 0.921, "tradeVolume": 5638 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-106.3468, 56.1304] }, "properties": { "country": "Canada", "code": "CA", "gdpPerCapita": 52051, "growthRate": 1.8, "developmentIndex": 0.936, "tradeVolume": 1198 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-102.5528, 23.6345] }, "properties": { "country": "Mexico", "code": "MX", "gdpPerCapita": 10405, "growthRate": 3.2, "developmentIndex": 0.758, "tradeVolume": 1126 }},

    // South America
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-51.9253, -14.2350] }, "properties": { "country": "Brazil", "code": "BR", "gdpPerCapita": 8917, "growthRate": 2.9, "developmentIndex": 0.754, "tradeVolume": 492 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-63.5887, -38.4161] }, "properties": { "country": "Argentina", "code": "AR", "gdpPerCapita": 10636, "growthRate": -2.5, "developmentIndex": 0.842, "tradeVolume": 142 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-78.1834, -1.8312] }, "properties": { "country": "Colombia", "code": "CO", "gdpPerCapita": 6424, "growthRate": 2.2, "developmentIndex": 0.752, "tradeVolume": 89 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-75.0152, -9.1900] }, "properties": { "country": "Peru", "code": "PE", "gdpPerCapita": 6692, "growthRate": 2.6, "developmentIndex": 0.762, "tradeVolume": 98 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-66.5897, 6.4238] }, "properties": { "country": "Venezuela", "code": "VE", "gdpPerCapita": 3713, "growthRate": -7.9, "developmentIndex": 0.711, "tradeVolume": 28 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-56.0278, -32.5228] }, "properties": { "country": "Uruguay", "code": "UY", "gdpPerCapita": 17278, "growthRate": 0.9, "developmentIndex": 0.809, "tradeVolume": 25 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-71.5430, -35.6751] }, "properties": { "country": "Chile", "code": "CL", "gdpPerCapita": 15346, "growthRate": 2.4, "developmentIndex": 0.855, "tradeVolume": 149 }},

    // Europe - Western
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [10.4515, 51.1657] }, "properties": { "country": "Germany", "code": "DE", "gdpPerCapita": 48756, "growthRate": 0.1, "developmentIndex": 0.942, "tradeVolume": 3205 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-0.1276, 51.5074] }, "properties": { "country": "United Kingdom", "code": "GB", "gdpPerCapita": 46371, "growthRate": 0.5, "developmentIndex": 0.929, "tradeVolume": 1318 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [2.2137, 46.2276] }, "properties": { "country": "France", "code": "FR", "gdpPerCapita": 42409, "growthRate": 0.9, "developmentIndex": 0.903, "tradeVolume": 1401 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [12.5674, 41.8719] }, "properties": { "country": "Italy", "code": "IT", "gdpPerCapita": 35657, "growthRate": 0.7, "developmentIndex": 0.895, "tradeVolume": 1080 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-3.7492, 40.4637] }, "properties": { "country": "Spain", "code": "ES", "gdpPerCapita": 30103, "growthRate": 2.5, "developmentIndex": 0.905, "tradeVolume": 746 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [4.4699, 50.5039] }, "properties": { "country": "Belgium", "code": "BE", "gdpPerCapita": 49529, "growthRate": 1.4, "developmentIndex": 0.937, "tradeVolume": 890 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [5.2913, 52.1326] }, "properties": { "country": "Netherlands", "code": "NL", "gdpPerCapita": 57016, "growthRate": 1.6, "developmentIndex": 0.941, "tradeVolume": 1325 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [8.2275, 46.8182] }, "properties": { "country": "Switzerland", "code": "CH", "gdpPerCapita": 92101, "growthRate": 1.0, "developmentIndex": 0.962, "tradeVolume": 679 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [14.5501, 47.5162] }, "properties": { "country": "Austria", "code": "AT", "gdpPerCapita": 53268, "growthRate": 0.8, "developmentIndex": 0.916, "tradeVolume": 403 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [10.7522, 59.9139] }, "properties": { "country": "Norway", "code": "NO", "gdpPerCapita": 89154, "growthRate": 1.2, "developmentIndex": 0.961, "tradeVolume": 242 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [18.6435, 60.1282] }, "properties": { "country": "Sweden", "code": "SE", "gdpPerCapita": 60239, "growthRate": 0.6, "developmentIndex": 0.947, "tradeVolume": 358 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [9.5018, 56.2639] }, "properties": { "country": "Denmark", "code": "DK", "gdpPerCapita": 68827, "growthRate": 1.8, "developmentIndex": 0.948, "tradeVolume": 268 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [25.7482, 61.9241] }, "properties": { "country": "Finland", "code": "FI", "gdpPerCapita": 53654, "growthRate": 0.5, "developmentIndex": 0.940, "tradeVolume": 161 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-8.2245, 53.4129] }, "properties": { "country": "Ireland", "code": "IE", "gdpPerCapita": 99152, "growthRate": 5.1, "developmentIndex": 0.945, "tradeVolume": 510 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-8.2245, 39.3999] }, "properties": { "country": "Portugal", "code": "PT", "gdpPerCapita": 24568, "growthRate": 2.3, "developmentIndex": 0.866, "tradeVolume": 164 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [23.7275, 37.9838] }, "properties": { "country": "Greece", "code": "GR", "gdpPerCapita": 20876, "growthRate": 2.0, "developmentIndex": 0.887, "tradeVolume": 138 }},

    // Europe - Eastern
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [19.5033, 51.9194] }, "properties": { "country": "Poland", "code": "PL", "gdpPerCapita": 17840, "growthRate": 5.3, "developmentIndex": 0.876, "tradeVolume": 571 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [25.0136, 45.9432] }, "properties": { "country": "Romania", "code": "RO", "gdpPerCapita": 14861, "growthRate": 4.8, "developmentIndex": 0.821, "tradeVolume": 189 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [19.5033, 47.1625] }, "properties": { "country": "Hungary", "code": "HU", "gdpPerCapita": 18773, "growthRate": 3.8, "developmentIndex": 0.846, "tradeVolume": 256 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [15.4730, 49.8175] }, "properties": { "country": "Czech Republic", "code": "CZ", "gdpPerCapita": 26821, "growthRate": 2.4, "developmentIndex": 0.889, "tradeVolume": 403 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [31.1656, 48.3794] }, "properties": { "country": "Ukraine", "code": "UA", "gdpPerCapita": 4534, "growthRate": 3.2, "developmentIndex": 0.773, "tradeVolume": 114 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [105.3188, 61.5240] }, "properties": { "country": "Russia", "code": "RU", "gdpPerCapita": 11654, "growthRate": 1.3, "developmentIndex": 0.824, "tradeVolume": 641 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [28.0323, 53.7098] }, "properties": { "country": "Belarus", "code": "BY", "gdpPerCapita": 7302, "growthRate": 3.1, "developmentIndex": 0.808, "tradeVolume": 78 }},

    // Middle East
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [53.6880, 32.4279] }, "properties": { "country": "Iran", "code": "IR", "gdpPerCapita": 5305, "growthRate": -6.8, "developmentIndex": 0.774, "tradeVolume": 138 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [35.2433, 31.0461] }, "properties": { "country": "Israel", "code": "IL", "gdpPerCapita": 54330, "growthRate": 3.4, "developmentIndex": 0.919, "tradeVolume": 158 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [45.0792, 23.8859] }, "properties": { "country": "Saudi Arabia", "code": "SA", "gdpPerCapita": 23186, "growthRate": 1.7, "developmentIndex": 0.875, "tradeVolume": 484 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [51.1839, 25.3548] }, "properties": { "country": "Qatar", "code": "QA", "gdpPerCapita": 62088, "growthRate": 1.4, "developmentIndex": 0.855, "tradeVolume": 151 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [54.3773, 24.4539] }, "properties": { "country": "UAE", "code": "AE", "gdpPerCapita": 44315, "growthRate": 3.8, "developmentIndex": 0.911, "tradeVolume": 628 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [47.4818, 29.3117] }, "properties": { "country": "Kuwait", "code": "KW", "gdpPerCapita": 27279, "growthRate": 1.2, "developmentIndex": 0.831, "tradeVolume": 124 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [35.9239, 33.8547] }, "properties": { "country": "Lebanon", "code": "LB", "gdpPerCapita": 4891, "growthRate": -21.4, "developmentIndex": 0.706, "tradeVolume": 28 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [36.2384, 30.5852] }, "properties": { "country": "Jordan", "code": "JO", "gdpPerCapita": 4405, "growthRate": 2.0, "developmentIndex": 0.720, "tradeVolume": 19 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [38.9637, 34.8021] }, "properties": { "country": "Syria", "code": "SY", "gdpPerCapita": 1266, "growthRate": -5.1, "developmentIndex": 0.577, "tradeVolume": 6 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [43.6793, 33.2232] }, "properties": { "country": "Iraq", "code": "IQ", "gdpPerCapita": 5023, "growthRate": 4.4, "developmentIndex": 0.686, "tradeVolume": 89 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [35.8623, 38.9637] }, "properties": { "country": "Turkey", "code": "TR", "gdpPerCapita": 10655, "growthRate": 5.6, "developmentIndex": 0.838, "tradeVolume": 446 }},

    // Africa - North
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [1.6596, 28.0339] }, "properties": { "country": "Algeria", "code": "DZ", "gdpPerCapita": 4014, "growthRate": 3.4, "developmentIndex": 0.748, "tradeVolume": 72 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [30.8025, 26.8206] }, "properties": { "country": "Egypt", "code": "EG", "gdpPerCapita": 3876, "growthRate": 3.6, "developmentIndex": 0.731, "tradeVolume": 71 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [9.5375, 33.8869] }, "properties": { "country": "Tunisia", "code": "TN", "gdpPerCapita": 3447, "growthRate": 1.0, "developmentIndex": 0.731, "tradeVolume": 35 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-7.0926, 31.7917] }, "properties": { "country": "Morocco", "code": "MA", "gdpPerCapita": 3456, "growthRate": 2.7, "developmentIndex": 0.683, "tradeVolume": 78 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [17.2283, 26.3351] }, "properties": { "country": "Libya", "code": "LY", "gdpPerCapita": 6357, "growthRate": -13.6, "developmentIndex": 0.718, "tradeVolume": 42 }},

    // Africa - Sub-Saharan
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [8.6753, 9.0820] }, "properties": { "country": "Nigeria", "code": "NG", "gdpPerCapita": 2184, "growthRate": 2.2, "developmentIndex": 0.535, "tradeVolume": 89 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [36.8219, -1.2921] }, "properties": { "country": "Kenya", "code": "KE", "gdpPerCapita": 2081, "growthRate": 5.4, "developmentIndex": 0.601, "tradeVolume": 32 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [24.9857, -30.5595] }, "properties": { "country": "South Africa", "code": "ZA", "gdpPerCapita": 6994, "growthRate": 0.7, "developmentIndex": 0.713, "tradeVolume": 198 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [40.4897, 9.1450] }, "properties": { "country": "Ethiopia", "code": "ET", "gdpPerCapita": 1028, "growthRate": 6.3, "developmentIndex": 0.485, "tradeVolume": 25 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [32.2903, -13.2543] }, "properties": { "country": "Tanzania", "code": "TZ", "gdpPerCapita": 1192, "growthRate": 4.9, "developmentIndex": 0.529, "tradeVolume": 18 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [32.5902, 0.3476] }, "properties": { "country": "Uganda", "code": "UG", "gdpPerCapita": 883, "growthRate": 6.5, "developmentIndex": 0.544, "tradeVolume": 11 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [37.9062, 0.0236] }, "properties": { "country": "Kenya", "code": "KE", "gdpPerCapita": 2081, "growthRate": 5.4, "developmentIndex": 0.601, "tradeVolume": 32 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-1.8312, 6.6111] }, "properties": { "country": "Ghana", "code": "GH", "gdpPerCapita": 2363, "growthRate": 4.4, "developmentIndex": 0.611, "tradeVolume": 28 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [5.3012, 7.5399] }, "properties": { "country": "Ivory Coast", "code": "CI", "gdpPerCapita": 2549, "growthRate": 6.7, "developmentIndex": 0.550, "tradeVolume": 24 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [1.0232, 7.9465] }, "properties": { "country": "Benin", "code": "BJ", "gdpPerCapita": 1358, "growthRate": 6.6, "developmentIndex": 0.525, "tradeVolume": 8 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-15.3105, 13.5432] }, "properties": { "country": "Senegal", "code": "SN", "gdpPerCapita": 1607, "growthRate": 4.6, "developmentIndex": 0.511, "tradeVolume": 12 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [14.4974, -22.9576] }, "properties": { "country": "Namibia", "code": "NA", "gdpPerCapita": 5413, "growthRate": -1.1, "developmentIndex": 0.615, "tradeVolume": 13 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [24.6849, -12.1644] }, "properties": { "country": "Zambia", "code": "ZM", "gdpPerCapita": 1291, "growthRate": 2.9, "developmentIndex": 0.565, "tradeVolume": 18 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [29.8739, -19.0154] }, "properties": { "country": "Zimbabwe", "code": "ZW", "gdpPerCapita": 1464, "growthRate": -6.0, "developmentIndex": 0.571, "tradeVolume": 9 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [29.8739, -3.3869] }, "properties": { "country": "Rwanda", "code": "RW", "gdpPerCapita": 822, "growthRate": 8.6, "developmentIndex": 0.534, "tradeVolume": 4 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [15.8277, -4.0383] }, "properties": { "country": "Congo", "code": "CG", "gdpPerCapita": 2290, "growthRate": -0.6, "developmentIndex": 0.571, "tradeVolume": 11 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [21.7587, 4.0383] }, "properties": { "country": "DR Congo", "code": "CD", "gdpPerCapita": 584, "growthRate": 4.4, "developmentIndex": 0.479, "tradeVolume": 18 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [11.6094, -0.8037] }, "properties": { "country": "Gabon", "code": "GA", "gdpPerCapita": 8017, "growthRate": 3.9, "developmentIndex": 0.706, "tradeVolume": 14 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [7.3697, 12.2543] }, "properties": { "country": "Cameroon", "code": "CM", "gdpPerCapita": 1662, "growthRate": 3.7, "developmentIndex": 0.576, "tradeVolume": 13 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-11.7799, 8.4606] }, "properties": { "country": "Sierra Leone", "code": "SL", "gdpPerCapita": 527, "growthRate": 3.5, "developmentIndex": 0.452, "tradeVolume": 3 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-1.0232, 7.9465] }, "properties": { "country": "Burkina Faso", "code": "BF", "gdpPerCapita": 893, "growthRate": 5.7, "developmentIndex": 0.449, "tradeVolume": 6 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-3.9966, 17.5707] }, "properties": { "country": "Mali", "code": "ML", "gdpPerCapita": 893, "growthRate": 4.8, "developmentIndex": 0.434, "tradeVolume": 7 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [8.6753, 15.4542] }, "properties": { "country": "Niger", "code": "NE", "gdpPerCapita": 553, "growthRate": 6.9, "developmentIndex": 0.400, "tradeVolume": 4 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [15.4542, 12.8628] }, "properties": { "country": "Chad", "code": "TD", "gdpPerCapita": 664, "growthRate": 3.0, "developmentIndex": 0.398, "tradeVolume": 5 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [43.3333, 11.8251] }, "properties": { "country": "Djibouti", "code": "DJ", "gdpPerCapita": 3425, "growthRate": 7.5, "developmentIndex": 0.509, "tradeVolume": 6 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [38.7578, 9.0000] }, "properties": { "country": "Somalia", "code": "SO", "gdpPerCapita": 448, "growthRate": 2.9, "developmentIndex": 0.361, "tradeVolume": 2 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [38.2682, 15.1794] }, "properties": { "country": "Eritrea", "code": "ER", "gdpPerCapita": 643, "growthRate": 3.8, "developmentIndex": 0.459, "tradeVolume": 2 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [38.7578, 38.2682] }, "properties": { "country": "Sudan", "code": "SD", "gdpPerCapita": 752, "growthRate": -2.5, "developmentIndex": 0.510, "tradeVolume": 8 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [35.5296, 31.5497] }, "properties": { "country": "South Sudan", "code": "SS", "gdpPerCapita": 275, "growthRate": 5.3, "developmentIndex": 0.385, "tradeVolume": 3 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [35.5296, -18.6657] }, "properties": { "country": "Mozambique", "code": "MZ", "gdpPerCapita": 503, "growthRate": 2.3, "developmentIndex": 0.456, "tradeVolume": 11 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [33.7489, -13.9626] }, "properties": { "country": "Malawi", "code": "MW", "gdpPerCapita": 636, "growthRate": 4.4, "developmentIndex": 0.512, "tradeVolume": 4 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [57.5522, -20.3484] }, "properties": { "country": "Mauritius", "code": "MU", "gdpPerCapita": 10217, "growthRate": 3.0, "developmentIndex": 0.802, "tradeVolume": 9 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [47.5079, -18.7669] }, "properties": { "country": "Madagascar", "code": "MG", "gdpPerCapita": 523, "growthRate": 4.8, "developmentIndex": 0.528, "tradeVolume": 6 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [25.0136, -22.3285] }, "properties": { "country": "Botswana", "code": "BW", "gdpPerCapita": 7348, "growthRate": 4.5, "developmentIndex": 0.735, "tradeVolume": 12 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [18.4241, -22.5609] }, "properties": { "country": "Angola", "code": "AO", "gdpPerCapita": 2792, "growthRate": -0.7, "developmentIndex": 0.586, "tradeVolume": 41 }},

    // Asia - East
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [104.1954, 35.8617] }, "properties": { "country": "China", "code": "CN", "gdpPerCapita": 12720, "growthRate": 5.2, "developmentIndex": 0.768, "tradeVolume": 5639 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [138.2529, 36.2048] }, "properties": { "country": "Japan", "code": "JP", "gdpPerCapita": 39285, "growthRate": 1.9, "developmentIndex": 0.925, "tradeVolume": 1485 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [127.7669, 35.9078] }, "properties": { "country": "South Korea", "code": "KR", "gdpPerCapita": 32422, "growthRate": 2.6, "developmentIndex": 0.916, "tradeVolume": 1220 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [127.5101, 40.3399] }, "properties": { "country": "North Korea", "code": "KP", "gdpPerCapita": 1300, "growthRate": -4.5, "developmentIndex": 0.550, "tradeVolume": 8 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [106.8456, 47.8864] }, "properties": { "country": "Mongolia", "code": "MN", "gdpPerCapita": 4339, "growthRate": 5.1, "developmentIndex": 0.739, "tradeVolume": 14 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [120.9605, 23.6978] }, "properties": { "country": "Taiwan", "code": "TW", "gdpPerCapita": 32756, "growthRate": 2.9, "developmentIndex": 0.916, "tradeVolume": 759 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [113.5439, 22.3193] }, "properties": { "country": "Hong Kong", "code": "HK", "gdpPerCapita": 49660, "growthRate": -1.3, "developmentIndex": 0.952, "tradeVolume": 1163 }},

    // Asia - Southeast
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [101.9758, 4.2105] }, "properties": { "country": "Malaysia", "code": "MY", "gdpPerCapita": 11414, "growthRate": 5.6, "developmentIndex": 0.810, "tradeVolume": 504 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [103.8198, 1.3521] }, "properties": { "country": "Singapore", "code": "SG", "gdpPerCapita": 72794, "growthRate": 3.6, "developmentIndex": 0.939, "tradeVolume": 1027 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [113.9213, -0.7893] }, "properties": { "country": "Indonesia", "code": "ID", "gdpPerCapita": 4332, "growthRate": 5.2, "developmentIndex": 0.718, "tradeVolume": 368 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [100.9925, 15.8700] }, "properties": { "country": "Thailand", "code": "TH", "gdpPerCapita": 7274, "growthRate": 2.6, "developmentIndex": 0.800, "tradeVolume": 506 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [121.7740, 12.8797] }, "properties": { "country": "Philippines", "code": "PH", "gdpPerCapita": 3485, "growthRate": 5.6, "developmentIndex": 0.718, "tradeVolume": 184 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [102.4955, 19.8563] }, "properties": { "country": "Laos", "code": "LA", "gdpPerCapita": 2535, "growthRate": 4.7, "developmentIndex": 0.607, "tradeVolume": 12 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [105.3188, 12.5657] }, "properties": { "country": "Cambodia", "code": "KH", "gdpPerCapita": 1625, "growthRate": 7.1, "developmentIndex": 0.593, "tradeVolume": 32 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [108.2772, 14.0583] }, "properties": { "country": "Vietnam", "code": "VN", "gdpPerCapita": 3694, "growthRate": 7.0, "developmentIndex": 0.703, "tradeVolume": 668 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [96.1951, 21.9162] }, "properties": { "country": "Myanmar", "code": "MM", "gdpPerCapita": 1408, "growthRate": 3.2, "developmentIndex": 0.585, "tradeVolume": 34 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [114.9095, 4.5353] }, "properties": { "country": "Brunei", "code": "BN", "gdpPerCapita": 31087, "growthRate": 3.9, "developmentIndex": 0.838, "tradeVolume": 18 }},

    // Asia - South
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [78.9629, 20.5937] }, "properties": { "country": "India", "code": "IN", "gdpPerCapita": 2389, "growthRate": 7.2, "developmentIndex": 0.645, "tradeVolume": 1217 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [69.3451, 30.3753] }, "properties": { "country": "Pakistan", "code": "PK", "gdpPerCapita": 1505, "growthRate": 5.8, "developmentIndex": 0.544, "tradeVolume": 83 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [90.3563, 23.6850] }, "properties": { "country": "Bangladesh", "code": "BD", "gdpPerCapita": 2457, "growthRate": 7.9, "developmentIndex": 0.661, "tradeVolume": 89 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [80.7718, 7.8731] }, "properties": { "country": "Sri Lanka", "code": "LK", "gdpPerCapita": 3682, "growthRate": -7.8, "developmentIndex": 0.782, "tradeVolume": 28 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [84.1240, 28.3949] }, "properties": { "country": "Nepal", "code": "NP", "gdpPerCapita": 1208, "growthRate": 5.8, "developmentIndex": 0.602, "tradeVolume": 13 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [90.4336, 27.5142] }, "properties": { "country": "Bhutan", "code": "BT", "gdpPerCapita": 3122, "growthRate": 3.8, "developmentIndex": 0.666, "tradeVolume": 2 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [73.2207, 4.1755] }, "properties": { "country": "Maldives", "code": "MV", "gdpPerCapita": 10366, "growthRate": 9.9, "developmentRate": 0.747, "tradeVolume": 5 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [66.9237, 41.3775] }, "properties": { "country": "Afghanistan", "code": "AF", "gdpPerCapita": 508, "growthRate": -20.7, "developmentIndex": 0.478, "tradeVolume": 7 }},

    // Asia - Central
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [66.9237, 41.3775] }, "properties": { "country": "Uzbekistan", "code": "UZ", "gdpPerCapita": 1983, "growthRate": 5.7, "developmentIndex": 0.727, "tradeVolume": 28 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [66.9237, 48.0196] }, "properties": { "country": "Kazakhstan", "code": "KZ", "gdpPerCapita": 9812, "growthRate": 4.1, "developmentIndex": 0.825, "tradeVolume": 115 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [71.2761, 38.8610] }, "properties": { "country": "Tajikistan", "code": "TJ", "gdpPerCapita": 859, "growthRate": 7.4, "developmentIndex": 0.668, "tradeVolume": 6 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [74.7661, 41.2044] }, "properties": { "country": "Kyrgyzstan", "code": "KG", "gdpPerCapita": 1276, "growthRate": 3.8, "developmentIndex": 0.697, "tradeVolume": 8 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [59.5563, 38.9697] }, "properties": { "country": "Turkmenistan", "code": "TM", "gdpPerCapita": 7612, "growthRate": 6.2, "developmentIndex": 0.715, "tradeVolume": 18 }},

    // Oceania
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [133.7751, -25.2744] }, "properties": { "country": "Australia", "code": "AU", "gdpPerCapita": 62723, "growthRate": 2.4, "developmentIndex": 0.951, "tradeVolume": 521 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [174.8860, -40.9006] }, "properties": { "country": "New Zealand", "code": "NZ", "gdpPerCapita": 48781, "growthRate": 2.8, "developmentIndex": 0.937, "tradeVolume": 89 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [143.9555, -6.3150] }, "properties": { "country": "Papua New Guinea", "code": "PG", "gdpPerCapita": 2829, "growthRate": 4.5, "developmentIndex": 0.558, "tradeVolume": 18 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [178.0650, -17.7134] }, "properties": { "country": "Fiji", "code": "FJ", "gdpPerCapita": 5740, "growthRate": 11.3, "developmentIndex": 0.743, "tradeVolume": 4 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [160.1562, -9.6457] }, "properties": { "country": "Solomon Islands", "code": "SB", "gdpPerCapita": 2336, "growthRate": 3.9, "developmentIndex": 0.567, "tradeVolume": 2 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [168.3273, -17.7333] }, "properties": { "country": "Vanuatu", "code": "VU", "gdpPerCapita": 3105, "growthRate": 2.8, "developmentIndex": 0.607, "tradeVolume": 1 }},

    // Caribbean & Central America
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-77.7812, 18.1096] }, "properties": { "country": "Jamaica", "code": "JM", "gdpPerCapita": 5582, "growthRate": 1.7, "developmentIndex": 0.709, "tradeVolume": 11 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-72.2852, 18.9712] }, "properties": { "country": "Haiti", "code": "HT", "gdpPerCapita": 1815, "growthRate": -1.7, "developmentIndex": 0.510, "tradeVolume": 4 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-70.1627, 18.7357] }, "properties": { "country": "Dominican Republic", "code": "DO", "gdpPerCapita": 8282, "growthRate": 5.0, "developmentIndex": 0.767, "tradeVolume": 28 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-80.7821, 21.5218] }, "properties": { "country": "Cuba", "code": "CU", "gdpPerCapita": 9296, "growthRate": -10.9, "developmentIndex": 0.764, "tradeVolume": 14 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-84.0907, 9.7489] }, "properties": { "country": "Costa Rica", "code": "CR", "gdpPerCapita": 12509, "growthRate": 4.3, "developmentIndex": 0.810, "tradeVolume": 31 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-86.2419, 12.8654] }, "properties": { "country": "Panama", "code": "PA", "gdpPerCapita": 15643, "growthRate": 10.8, "developmentIndex": 0.815, "tradeVolume": 89 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-88.8976, 13.7942] }, "properties": { "country": "El Salvador", "code": "SV", "gdpPerCapita": 4187, "growthRate": 2.6, "developmentIndex": 0.675, "tradeVolume": 14 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-90.2308, 15.7835] }, "properties": { "country": "Guatemala", "code": "GT", "gdpPerCapita": 4603, "growthRate": 4.1, "developmentIndex": 0.663, "tradeVolume": 24 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-86.2419, 14.6349] }, "properties": { "country": "Honduras", "code": "HN", "gdpPerCapita": 2830, "growthRate": 3.7, "developmentIndex": 0.621, "tradeVolume": 16 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-85.2072, 12.8654] }, "properties": { "country": "Nicaragua", "code": "NI", "gdpPerCapita": 2028, "growthRate": -3.8, "developmentIndex": 0.660, "tradeVolume": 11 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-88.4976, 17.1899] }, "properties": { "country": "Belize", "code": "BZ", "gdpPerCapita": 4806, "growthRate": 5.2, "developmentIndex": 0.716, "tradeVolume": 2 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-61.2225, 13.1939] }, "properties": { "country": "Trinidad and Tobago", "code": "TT", "gdpPerCapita": 16223, "growthRate": -0.4, "developmentIndex": 0.810, "tradeVolume": 18 }},
    { "type": "Feature", "geometry": { "type": "Point", "coordinates": [-61.5742, 10.6918] }, "properties": { "country": "Barbados", "code": "BB", "gdpPerCapita": 17758, "growthRate": 4.1, "developmentIndex": 0.814, "tradeVolume": 3 }}
  ]
};
