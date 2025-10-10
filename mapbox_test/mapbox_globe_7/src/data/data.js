// Global Online Education Platform Growth Data (2010-2024)
// Temporal visualization of MOOC platforms, online universities, and education centers
// Data includes enrollment growth, completion rates, and platform expansion metrics

const educationData = {
    "type": "FeatureCollection",
    "features": [
        // Major MOOC Platforms and Online Universities
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-122.4194, 37.7749] },
            "properties": {
                "name": "Coursera",
                "type": "MOOC Platform",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 1800000, "courses": 200, "completionRate": 7 },
                    "2014": { "enrollment": 12000000, "courses": 850, "completionRate": 9 },
                    "2016": { "enrollment": 23000000, "courses": 2000, "completionRate": 11 },
                    "2018": { "enrollment": 37000000, "courses": 3200, "completionRate": 13 },
                    "2020": { "enrollment": 76000000, "courses": 4600, "completionRate": 15 },
                    "2022": { "enrollment": 100000000, "courses": 6000, "completionRate": 16 },
                    "2024": { "enrollment": 136000000, "courses": 7500, "completionRate": 18 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-71.1167, 42.3736] },
            "properties": {
                "name": "edX",
                "type": "MOOC Platform",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 1000000, "courses": 30, "completionRate": 8 },
                    "2014": { "enrollment": 5000000, "courses": 450, "completionRate": 10 },
                    "2016": { "enrollment": 10000000, "courses": 1200, "completionRate": 12 },
                    "2018": { "enrollment": 18000000, "courses": 2400, "completionRate": 13 },
                    "2020": { "enrollment": 35000000, "courses": 3500, "completionRate": 14 },
                    "2022": { "enrollment": 45000000, "courses": 4200, "completionRate": 15 },
                    "2024": { "enrollment": 55000000, "courses": 5000, "completionRate": 16 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-0.1276, 51.5074] },
            "properties": {
                "name": "FutureLearn",
                "type": "MOOC Platform",
                "country": "UK",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 2000000, "courses": 180, "completionRate": 11 },
                    "2016": { "enrollment": 5000000, "courses": 500, "completionRate": 13 },
                    "2018": { "enrollment": 8000000, "courses": 900, "completionRate": 14 },
                    "2020": { "enrollment": 12000000, "courses": 1400, "completionRate": 15 },
                    "2022": { "enrollment": 15000000, "courses": 1800, "completionRate": 16 },
                    "2024": { "enrollment": 18000000, "courses": 2200, "completionRate": 17 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-74.0060, 40.7128] },
            "properties": {
                "name": "Udacity",
                "type": "MOOC Platform",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 1600000, "courses": 18, "completionRate": 6 },
                    "2014": { "enrollment": 4000000, "courses": 65, "completionRate": 8 },
                    "2016": { "enrollment": 7000000, "courses": 120, "completionRate": 10 },
                    "2018": { "enrollment": 10000000, "courses": 200, "completionRate": 11 },
                    "2020": { "enrollment": 12000000, "courses": 280, "completionRate": 12 },
                    "2022": { "enrollment": 14000000, "courses": 350, "completionRate": 13 },
                    "2024": { "enrollment": 16000000, "courses": 420, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [116.4074, 39.9042] },
            "properties": {
                "name": "XuetangX",
                "type": "MOOC Platform",
                "country": "China",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 3000000, "courses": 300, "completionRate": 15 },
                    "2016": { "enrollment": 8000000, "courses": 800, "completionRate": 17 },
                    "2018": { "enrollment": 15000000, "courses": 1500, "completionRate": 18 },
                    "2020": { "enrollment": 25000000, "courses": 2500, "completionRate": 19 },
                    "2022": { "enrollment": 40000000, "courses": 3800, "completionRate": 20 },
                    "2024": { "enrollment": 58000000, "courses": 5200, "completionRate": 21 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [2.3522, 48.8566] },
            "properties": {
                "name": "OpenClassrooms",
                "type": "MOOC Platform",
                "country": "France",
                "yearData": {
                    "2010": { "enrollment": 500000, "courses": 50, "completionRate": 8 },
                    "2012": { "enrollment": 1000000, "courses": 100, "completionRate": 9 },
                    "2014": { "enrollment": 2000000, "courses": 200, "completionRate": 10 },
                    "2016": { "enrollment": 3500000, "courses": 350, "completionRate": 11 },
                    "2018": { "enrollment": 5000000, "courses": 500, "completionRate": 12 },
                    "2020": { "enrollment": 6500000, "courses": 650, "completionRate": 13 },
                    "2022": { "enrollment": 8000000, "courses": 800, "completionRate": 14 },
                    "2024": { "enrollment": 10000000, "courses": 950, "completionRate": 15 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-73.9352, 40.7306] },
            "properties": {
                "name": "Khan Academy",
                "type": "Educational Platform",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 2000000, "courses": 100, "completionRate": 25 },
                    "2012": { "enrollment": 6000000, "courses": 250, "completionRate": 27 },
                    "2014": { "enrollment": 10000000, "courses": 400, "completionRate": 28 },
                    "2016": { "enrollment": 15000000, "courses": 550, "completionRate": 29 },
                    "2018": { "enrollment": 18000000, "courses": 700, "completionRate": 30 },
                    "2020": { "enrollment": 24000000, "courses": 900, "completionRate": 31 },
                    "2022": { "enrollment": 28000000, "courses": 1100, "completionRate": 32 },
                    "2024": { "enrollment": 32000000, "courses": 1300, "completionRate": 33 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-122.3321, 47.6062] },
            "properties": {
                "name": "Pluralsight",
                "type": "Professional Training",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 100000, "courses": 80, "completionRate": 12 },
                    "2012": { "enrollment": 500000, "courses": 200, "completionRate": 13 },
                    "2014": { "enrollment": 1500000, "courses": 400, "completionRate": 14 },
                    "2016": { "enrollment": 3000000, "courses": 700, "completionRate": 15 },
                    "2018": { "enrollment": 5000000, "courses": 1200, "completionRate": 16 },
                    "2020": { "enrollment": 7500000, "courses": 1800, "completionRate": 17 },
                    "2022": { "enrollment": 9000000, "courses": 2200, "completionRate": 18 },
                    "2024": { "enrollment": 10500000, "courses": 2600, "completionRate": 19 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [77.1025, 28.7041] },
            "properties": {
                "name": "NPTEL",
                "type": "MOOC Platform",
                "country": "India",
                "yearData": {
                    "2010": { "enrollment": 500000, "courses": 120, "completionRate": 10 },
                    "2012": { "enrollment": 1000000, "courses": 250, "completionRate": 11 },
                    "2014": { "enrollment": 2500000, "courses": 450, "completionRate": 12 },
                    "2016": { "enrollment": 5000000, "courses": 750, "completionRate": 13 },
                    "2018": { "enrollment": 8000000, "courses": 1100, "completionRate": 14 },
                    "2020": { "enrollment": 12000000, "courses": 1500, "completionRate": 15 },
                    "2022": { "enrollment": 18000000, "courses": 2000, "completionRate": 16 },
                    "2024": { "enrollment": 25000000, "courses": 2500, "completionRate": 17 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [139.6917, 35.6895] },
            "properties": {
                "name": "JMOOC",
                "type": "MOOC Platform",
                "country": "Japan",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 800000, "courses": 80, "completionRate": 14 },
                    "2016": { "enrollment": 1500000, "courses": 150, "completionRate": 15 },
                    "2018": { "enrollment": 2500000, "courses": 250, "completionRate": 16 },
                    "2020": { "enrollment": 3500000, "courses": 380, "completionRate": 17 },
                    "2022": { "enrollment": 4500000, "courses": 500, "completionRate": 18 },
                    "2024": { "enrollment": 5500000, "courses": 620, "completionRate": 19 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-99.1332, 19.4326] },
            "properties": {
                "name": "MéxicoX",
                "type": "MOOC Platform",
                "country": "Mexico",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 400000, "courses": 40, "completionRate": 9 },
                    "2016": { "enrollment": 900000, "courses": 90, "completionRate": 10 },
                    "2018": { "enrollment": 1500000, "courses": 150, "completionRate": 11 },
                    "2020": { "enrollment": 2200000, "courses": 220, "completionRate": 12 },
                    "2022": { "enrollment": 2800000, "courses": 280, "completionRate": 13 },
                    "2024": { "enrollment": 3400000, "courses": 340, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [13.4050, 52.5200] },
            "properties": {
                "name": "iversity",
                "type": "MOOC Platform",
                "country": "Germany",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 600000, "courses": 60, "completionRate": 10 },
                    "2016": { "enrollment": 1200000, "courses": 120, "completionRate": 11 },
                    "2018": { "enrollment": 1800000, "courses": 180, "completionRate": 12 },
                    "2020": { "enrollment": 2200000, "courses": 220, "completionRate": 13 },
                    "2022": { "enrollment": 2500000, "courses": 250, "completionRate": 14 },
                    "2024": { "enrollment": 2800000, "courses": 280, "completionRate": 15 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [151.2093, -33.8688] },
            "properties": {
                "name": "Open Universities Australia",
                "type": "Online University",
                "country": "Australia",
                "yearData": {
                    "2010": { "enrollment": 15000, "courses": 500, "completionRate": 65 },
                    "2012": { "enrollment": 20000, "courses": 600, "completionRate": 66 },
                    "2014": { "enrollment": 25000, "courses": 700, "completionRate": 67 },
                    "2016": { "enrollment": 30000, "courses": 800, "completionRate": 68 },
                    "2018": { "enrollment": 35000, "courses": 900, "completionRate": 69 },
                    "2020": { "enrollment": 42000, "courses": 1000, "completionRate": 70 },
                    "2022": { "enrollment": 48000, "courses": 1100, "completionRate": 71 },
                    "2024": { "enrollment": 54000, "courses": 1200, "completionRate": 72 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [126.9780, 37.5665] },
            "properties": {
                "name": "K-MOOC",
                "type": "MOOC Platform",
                "country": "South Korea",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2016": { "enrollment": 1000000, "courses": 100, "completionRate": 16 },
                    "2018": { "enrollment": 2000000, "courses": 200, "completionRate": 17 },
                    "2020": { "enrollment": 3200000, "courses": 320, "completionRate": 18 },
                    "2022": { "enrollment": 4500000, "courses": 450, "completionRate": 19 },
                    "2024": { "enrollment": 6000000, "courses": 600, "completionRate": 20 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [103.8198, 1.3521] },
            "properties": {
                "name": "OpenLearning",
                "type": "MOOC Platform",
                "country": "Singapore",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 500000, "courses": 50, "completionRate": 12 },
                    "2016": { "enrollment": 1000000, "courses": 100, "completionRate": 13 },
                    "2018": { "enrollment": 1800000, "courses": 180, "completionRate": 14 },
                    "2020": { "enrollment": 2500000, "courses": 250, "completionRate": 15 },
                    "2022": { "enrollment": 3200000, "courses": 320, "completionRate": 16 },
                    "2024": { "enrollment": 4000000, "courses": 400, "completionRate": 17 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-46.6333, -23.5505] },
            "properties": {
                "name": "Veduca",
                "type": "MOOC Platform",
                "country": "Brazil",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 300000, "courses": 30, "completionRate": 8 },
                    "2014": { "enrollment": 800000, "courses": 80, "completionRate": 9 },
                    "2016": { "enrollment": 1500000, "courses": 150, "completionRate": 10 },
                    "2018": { "enrollment": 2500000, "courses": 250, "completionRate": 11 },
                    "2020": { "enrollment": 3500000, "courses": 350, "completionRate": 12 },
                    "2022": { "enrollment": 4500000, "courses": 450, "completionRate": 13 },
                    "2024": { "enrollment": 5500000, "courses": 550, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [37.6173, 55.7558] },
            "properties": {
                "name": "Stepik",
                "type": "MOOC Platform",
                "country": "Russia",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 500000, "courses": 50, "completionRate": 11 },
                    "2016": { "enrollment": 1200000, "courses": 120, "completionRate": 12 },
                    "2018": { "enrollment": 2500000, "courses": 250, "completionRate": 13 },
                    "2020": { "enrollment": 4000000, "courses": 400, "completionRate": 14 },
                    "2022": { "enrollment": 6000000, "courses": 600, "completionRate": 15 },
                    "2024": { "enrollment": 8000000, "courses": 800, "completionRate": 16 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [12.4964, 41.9028] },
            "properties": {
                "name": "EduOpen",
                "type": "MOOC Platform",
                "country": "Italy",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2016": { "enrollment": 400000, "courses": 40, "completionRate": 10 },
                    "2018": { "enrollment": 900000, "courses": 90, "completionRate": 11 },
                    "2020": { "enrollment": 1500000, "courses": 150, "completionRate": 12 },
                    "2022": { "enrollment": 2000000, "courses": 200, "completionRate": 13 },
                    "2024": { "enrollment": 2500000, "courses": 250, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [31.2357, 30.0444] },
            "properties": {
                "name": "Rwaq",
                "type": "MOOC Platform",
                "country": "Egypt",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 300000, "courses": 30, "completionRate": 8 },
                    "2016": { "enrollment": 700000, "courses": 70, "completionRate": 9 },
                    "2018": { "enrollment": 1200000, "courses": 120, "completionRate": 10 },
                    "2020": { "enrollment": 1800000, "courses": 180, "completionRate": 11 },
                    "2022": { "enrollment": 2500000, "courses": 250, "completionRate": 12 },
                    "2024": { "enrollment": 3200000, "courses": 320, "completionRate": 13 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [18.4241, -33.9249] },
            "properties": {
                "name": "GetSmarter",
                "type": "Online University",
                "country": "South Africa",
                "yearData": {
                    "2010": { "enrollment": 5000, "courses": 20, "completionRate": 55 },
                    "2012": { "enrollment": 10000, "courses": 40, "completionRate": 57 },
                    "2014": { "enrollment": 20000, "courses": 80, "completionRate": 59 },
                    "2016": { "enrollment": 35000, "courses": 140, "completionRate": 61 },
                    "2018": { "enrollment": 50000, "courses": 200, "completionRate": 63 },
                    "2020": { "enrollment": 70000, "courses": 280, "completionRate": 65 },
                    "2022": { "enrollment": 85000, "courses": 340, "completionRate": 67 },
                    "2024": { "enrollment": 100000, "courses": 400, "completionRate": 69 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-97.7431, 30.2672] },
            "properties": {
                "name": "Udemy",
                "type": "Course Marketplace",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 100000, "courses": 400, "completionRate": 15 },
                    "2012": { "enrollment": 2000000, "courses": 5000, "completionRate": 16 },
                    "2014": { "enrollment": 8000000, "courses": 20000, "completionRate": 17 },
                    "2016": { "enrollment": 17000000, "courses": 55000, "completionRate": 18 },
                    "2018": { "enrollment": 30000000, "courses": 100000, "completionRate": 19 },
                    "2020": { "enrollment": 50000000, "courses": 155000, "completionRate": 20 },
                    "2022": { "enrollment": 62000000, "courses": 200000, "completionRate": 21 },
                    "2024": { "enrollment": 75000000, "courses": 250000, "completionRate": 22 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-122.0842, 37.4220] },
            "properties": {
                "name": "LinkedIn Learning",
                "type": "Professional Training",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 500000, "courses": 1000, "completionRate": 20 },
                    "2012": { "enrollment": 1500000, "courses": 2500, "completionRate": 21 },
                    "2014": { "enrollment": 3000000, "courses": 5000, "completionRate": 22 },
                    "2016": { "enrollment": 5000000, "courses": 9000, "completionRate": 23 },
                    "2018": { "enrollment": 10000000, "courses": 13000, "completionRate": 24 },
                    "2020": { "enrollment": 16000000, "courses": 16000, "completionRate": 25 },
                    "2022": { "enrollment": 20000000, "courses": 18000, "completionRate": 26 },
                    "2024": { "enrollment": 25000000, "courses": 20000, "completionRate": 27 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-0.1426, 51.5007] },
            "properties": {
                "name": "DataCamp",
                "type": "Tech Training",
                "country": "UK",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 100000, "courses": 20, "completionRate": 18 },
                    "2016": { "enrollment": 500000, "courses": 80, "completionRate": 19 },
                    "2018": { "enrollment": 2000000, "courses": 200, "completionRate": 20 },
                    "2020": { "enrollment": 5000000, "courses": 350, "completionRate": 21 },
                    "2022": { "enrollment": 8000000, "courses": 450, "completionRate": 22 },
                    "2024": { "enrollment": 12000000, "courses": 550, "completionRate": 23 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [121.4737, 31.2304] },
            "properties": {
                "name": "NetEase Cloud Classroom",
                "type": "MOOC Platform",
                "country": "China",
                "yearData": {
                    "2010": { "enrollment": 1000000, "courses": 200, "completionRate": 12 },
                    "2012": { "enrollment": 3000000, "courses": 500, "completionRate": 13 },
                    "2014": { "enrollment": 8000000, "courses": 1200, "completionRate": 14 },
                    "2016": { "enrollment": 15000000, "courses": 2500, "completionRate": 15 },
                    "2018": { "enrollment": 25000000, "courses": 4000, "completionRate": 16 },
                    "2020": { "enrollment": 40000000, "courses": 6500, "completionRate": 17 },
                    "2022": { "enrollment": 58000000, "courses": 9000, "completionRate": 18 },
                    "2024": { "enrollment": 78000000, "courses": 12000, "completionRate": 19 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [114.0579, 22.5431] },
            "properties": {
                "name": "Tencent Classroom",
                "type": "Educational Platform",
                "country": "China",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 2000000, "courses": 300, "completionRate": 11 },
                    "2014": { "enrollment": 6000000, "courses": 900, "completionRate": 12 },
                    "2016": { "enrollment": 12000000, "courses": 2000, "completionRate": 13 },
                    "2018": { "enrollment": 22000000, "courses": 3500, "completionRate": 14 },
                    "2020": { "enrollment": 38000000, "courses": 6000, "completionRate": 15 },
                    "2022": { "enrollment": 55000000, "courses": 8500, "completionRate": 16 },
                    "2024": { "enrollment": 75000000, "courses": 11000, "completionRate": 17 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [72.8777, 19.0760] },
            "properties": {
                "name": "upGrad",
                "type": "Online University",
                "country": "India",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2016": { "enrollment": 50000, "courses": 15, "completionRate": 58 },
                    "2018": { "enrollment": 200000, "courses": 45, "completionRate": 60 },
                    "2020": { "enrollment": 500000, "courses": 90, "completionRate": 62 },
                    "2022": { "enrollment": 1000000, "courses": 150, "completionRate": 64 },
                    "2024": { "enrollment": 1800000, "courses": 220, "completionRate": 66 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [77.5946, 12.9716] },
            "properties": {
                "name": "Byju's",
                "type": "Educational Platform",
                "country": "India",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 100000, "courses": 50, "completionRate": 30 },
                    "2014": { "enrollment": 500000, "courses": 150, "completionRate": 32 },
                    "2016": { "enrollment": 2000000, "courses": 400, "completionRate": 34 },
                    "2018": { "enrollment": 8000000, "courses": 800, "completionRate": 36 },
                    "2020": { "enrollment": 20000000, "courses": 1500, "completionRate": 38 },
                    "2022": { "enrollment": 35000000, "courses": 2500, "completionRate": 40 },
                    "2024": { "enrollment": 50000000, "courses": 3500, "completionRate": 42 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [106.8456, -6.2088] },
            "properties": {
                "name": "Ruangguru",
                "type": "Educational Platform",
                "country": "Indonesia",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 100000, "courses": 50, "completionRate": 25 },
                    "2016": { "enrollment": 500000, "courses": 150, "completionRate": 27 },
                    "2018": { "enrollment": 2000000, "courses": 400, "completionRate": 29 },
                    "2020": { "enrollment": 5000000, "courses": 800, "completionRate": 31 },
                    "2022": { "enrollment": 10000000, "courses": 1400, "completionRate": 33 },
                    "2024": { "enrollment": 15000000, "courses": 2000, "completionRate": 35 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [100.5018, 13.7563] },
            "properties": {
                "name": "ThaiMOOC",
                "type": "MOOC Platform",
                "country": "Thailand",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 200000, "courses": 20, "completionRate": 9 },
                    "2016": { "enrollment": 500000, "courses": 50, "completionRate": 10 },
                    "2018": { "enrollment": 1000000, "courses": 100, "completionRate": 11 },
                    "2020": { "enrollment": 1800000, "courses": 180, "completionRate": 12 },
                    "2022": { "enrollment": 2500000, "courses": 250, "completionRate": 13 },
                    "2024": { "enrollment": 3200000, "courses": 320, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [105.8342, 21.0285] },
            "properties": {
                "name": "VietMOOC",
                "type": "MOOC Platform",
                "country": "Vietnam",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2016": { "enrollment": 300000, "courses": 30, "completionRate": 10 },
                    "2018": { "enrollment": 800000, "courses": 80, "completionRate": 11 },
                    "2020": { "enrollment": 1500000, "courses": 150, "completionRate": 12 },
                    "2022": { "enrollment": 2500000, "courses": 250, "completionRate": 13 },
                    "2024": { "enrollment": 3800000, "courses": 380, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [120.9842, 14.5995] },
            "properties": {
                "name": "FilipiKnow Academy",
                "type": "Educational Platform",
                "country": "Philippines",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 100000, "courses": 25, "completionRate": 15 },
                    "2016": { "enrollment": 300000, "courses": 75, "completionRate": 16 },
                    "2018": { "enrollment": 700000, "courses": 175, "completionRate": 17 },
                    "2020": { "enrollment": 1200000, "courses": 300, "completionRate": 18 },
                    "2022": { "enrollment": 1800000, "courses": 450, "completionRate": 19 },
                    "2024": { "enrollment": 2500000, "courses": 625, "completionRate": 20 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [67.0011, 24.8607] },
            "properties": {
                "name": "Virtual University of Pakistan",
                "type": "Online University",
                "country": "Pakistan",
                "yearData": {
                    "2010": { "enrollment": 80000, "courses": 120, "completionRate": 45 },
                    "2012": { "enrollment": 100000, "courses": 140, "completionRate": 46 },
                    "2014": { "enrollment": 120000, "courses": 160, "completionRate": 47 },
                    "2016": { "enrollment": 140000, "courses": 180, "completionRate": 48 },
                    "2018": { "enrollment": 160000, "courses": 200, "completionRate": 49 },
                    "2020": { "enrollment": 180000, "courses": 220, "completionRate": 50 },
                    "2022": { "enrollment": 200000, "courses": 240, "completionRate": 51 },
                    "2024": { "enrollment": 220000, "courses": 260, "completionRate": 52 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [44.3661, 33.3152] },
            "properties": {
                "name": "Edraak",
                "type": "MOOC Platform",
                "country": "Jordan",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 500000, "courses": 50, "completionRate": 10 },
                    "2016": { "enrollment": 1200000, "courses": 120, "completionRate": 11 },
                    "2018": { "enrollment": 2000000, "courses": 200, "completionRate": 12 },
                    "2020": { "enrollment": 3000000, "courses": 300, "completionRate": 13 },
                    "2022": { "enrollment": 4000000, "courses": 400, "completionRate": 14 },
                    "2024": { "enrollment": 5200000, "courses": 520, "completionRate": 15 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [51.5310, 25.2854] },
            "properties": {
                "name": "Qatar Virtual University",
                "type": "Online University",
                "country": "Qatar",
                "yearData": {
                    "2010": { "enrollment": 2000, "courses": 30, "completionRate": 60 },
                    "2012": { "enrollment": 3000, "courses": 40, "completionRate": 61 },
                    "2014": { "enrollment": 4500, "courses": 55, "completionRate": 62 },
                    "2016": { "enrollment": 6000, "courses": 70, "completionRate": 63 },
                    "2018": { "enrollment": 8000, "courses": 90, "completionRate": 64 },
                    "2020": { "enrollment": 10000, "courses": 110, "completionRate": 65 },
                    "2022": { "enrollment": 12000, "courses": 130, "completionRate": 66 },
                    "2024": { "enrollment": 14500, "courses": 155, "completionRate": 67 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [55.2708, 25.2048] },
            "properties": {
                "name": "Alison",
                "type": "MOOC Platform",
                "country": "Ireland",
                "yearData": {
                    "2010": { "enrollment": 1000000, "courses": 400, "completionRate": 12 },
                    "2012": { "enrollment": 3000000, "courses": 600, "completionRate": 13 },
                    "2014": { "enrollment": 6000000, "courses": 1000, "completionRate": 14 },
                    "2016": { "enrollment": 10000000, "courses": 1500, "completionRate": 15 },
                    "2018": { "enrollment": 14000000, "courses": 2000, "completionRate": 16 },
                    "2020": { "enrollment": 20000000, "courses": 3000, "completionRate": 17 },
                    "2022": { "enrollment": 25000000, "courses": 4000, "completionRate": 18 },
                    "2024": { "enrollment": 30000000, "courses": 5000, "completionRate": 19 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-6.2603, 53.3498] },
            "properties": {
                "name": "OpenLearn",
                "type": "Educational Platform",
                "country": "UK",
                "yearData": {
                    "2010": { "enrollment": 2000000, "courses": 500, "completionRate": 18 },
                    "2012": { "enrollment": 3500000, "courses": 700, "completionRate": 19 },
                    "2014": { "enrollment": 5000000, "courses": 900, "completionRate": 20 },
                    "2016": { "enrollment": 7000000, "courses": 1100, "completionRate": 21 },
                    "2018": { "enrollment": 9000000, "courses": 1300, "completionRate": 22 },
                    "2020": { "enrollment": 12000000, "courses": 1500, "completionRate": 23 },
                    "2022": { "enrollment": 15000000, "courses": 1700, "completionRate": 24 },
                    "2024": { "enrollment": 18000000, "courses": 1900, "completionRate": 25 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [4.8945, 52.3702] },
            "properties": {
                "name": "Canvas Network",
                "type": "MOOC Platform",
                "country": "Netherlands",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 300000, "courses": 30, "completionRate": 10 },
                    "2014": { "enrollment": 1000000, "courses": 100, "completionRate": 11 },
                    "2016": { "enrollment": 2000000, "courses": 200, "completionRate": 12 },
                    "2018": { "enrollment": 3500000, "courses": 350, "completionRate": 13 },
                    "2020": { "enrollment": 5000000, "courses": 500, "completionRate": 14 },
                    "2022": { "enrollment": 6500000, "courses": 650, "completionRate": 15 },
                    "2024": { "enrollment": 8000000, "courses": 800, "completionRate": 16 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [10.7522, 59.9139] },
            "properties": {
                "name": "Nordic MOOC",
                "type": "MOOC Platform",
                "country": "Norway",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 200000, "courses": 20, "completionRate": 12 },
                    "2016": { "enrollment": 500000, "courses": 50, "completionRate": 13 },
                    "2018": { "enrollment": 900000, "courses": 90, "completionRate": 14 },
                    "2020": { "enrollment": 1300000, "courses": 130, "completionRate": 15 },
                    "2022": { "enrollment": 1700000, "courses": 170, "completionRate": 16 },
                    "2024": { "enrollment": 2100000, "courses": 210, "completionRate": 17 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [18.0686, 59.3293] },
            "properties": {
                "name": "Swedish MOOC",
                "type": "MOOC Platform",
                "country": "Sweden",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 150000, "courses": 15, "completionRate": 13 },
                    "2016": { "enrollment": 400000, "courses": 40, "completionRate": 14 },
                    "2018": { "enrollment": 700000, "courses": 70, "completionRate": 15 },
                    "2020": { "enrollment": 1000000, "courses": 100, "completionRate": 16 },
                    "2022": { "enrollment": 1300000, "courses": 130, "completionRate": 17 },
                    "2024": { "enrollment": 1600000, "courses": 160, "completionRate": 18 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [24.9384, 60.1699] },
            "properties": {
                "name": "Finnish MOOC",
                "type": "MOOC Platform",
                "country": "Finland",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 100000, "courses": 10, "completionRate": 14 },
                    "2016": { "enrollment": 300000, "courses": 30, "completionRate": 15 },
                    "2018": { "enrollment": 550000, "courses": 55, "completionRate": 16 },
                    "2020": { "enrollment": 800000, "courses": 80, "completionRate": 17 },
                    "2022": { "enrollment": 1000000, "courses": 100, "completionRate": 18 },
                    "2024": { "enrollment": 1200000, "courses": 120, "completionRate": 19 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [12.5683, 55.6761] },
            "properties": {
                "name": "Danish MOOC",
                "type": "MOOC Platform",
                "country": "Denmark",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 120000, "courses": 12, "completionRate": 13 },
                    "2016": { "enrollment": 320000, "courses": 32, "completionRate": 14 },
                    "2018": { "enrollment": 580000, "courses": 58, "completionRate": 15 },
                    "2020": { "enrollment": 850000, "courses": 85, "completionRate": 16 },
                    "2022": { "enrollment": 1100000, "courses": 110, "completionRate": 17 },
                    "2024": { "enrollment": 1350000, "courses": 135, "completionRate": 18 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-3.7038, 40.4168] },
            "properties": {
                "name": "MiriadaX",
                "type": "MOOC Platform",
                "country": "Spain",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 1500000, "courses": 150, "completionRate": 9 },
                    "2016": { "enrollment": 3000000, "courses": 300, "completionRate": 10 },
                    "2018": { "enrollment": 5000000, "courses": 500, "completionRate": 11 },
                    "2020": { "enrollment": 6500000, "courses": 650, "completionRate": 12 },
                    "2022": { "enrollment": 8000000, "courses": 800, "completionRate": 13 },
                    "2024": { "enrollment": 9500000, "courses": 950, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-9.1393, 38.7223] },
            "properties": {
                "name": "NAU Portugal",
                "type": "MOOC Platform",
                "country": "Portugal",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2016": { "enrollment": 200000, "courses": 20, "completionRate": 10 },
                    "2018": { "enrollment": 500000, "courses": 50, "completionRate": 11 },
                    "2020": { "enrollment": 900000, "courses": 90, "completionRate": 12 },
                    "2022": { "enrollment": 1300000, "courses": 130, "completionRate": 13 },
                    "2024": { "enrollment": 1700000, "courses": 170, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [14.5058, 46.0569] },
            "properties": {
                "name": "OpenupEd",
                "type": "MOOC Platform",
                "country": "Slovenia",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 300000, "courses": 30, "completionRate": 11 },
                    "2016": { "enrollment": 700000, "courses": 70, "completionRate": 12 },
                    "2018": { "enrollment": 1200000, "courses": 120, "completionRate": 13 },
                    "2020": { "enrollment": 1800000, "courses": 180, "completionRate": 14 },
                    "2022": { "enrollment": 2400000, "courses": 240, "completionRate": 15 },
                    "2024": { "enrollment": 3000000, "courses": 300, "completionRate": 16 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [21.0122, 52.2297] },
            "properties": {
                "name": "Polish MOOC",
                "type": "MOOC Platform",
                "country": "Poland",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 250000, "courses": 25, "completionRate": 10 },
                    "2016": { "enrollment": 600000, "courses": 60, "completionRate": 11 },
                    "2018": { "enrollment": 1100000, "courses": 110, "completionRate": 12 },
                    "2020": { "enrollment": 1700000, "courses": 170, "completionRate": 13 },
                    "2022": { "enrollment": 2300000, "courses": 230, "completionRate": 14 },
                    "2024": { "enrollment": 2900000, "courses": 290, "completionRate": 15 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [23.7275, 37.9838] },
            "properties": {
                "name": "Greek MOOC",
                "type": "MOOC Platform",
                "country": "Greece",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 150000, "courses": 15, "completionRate": 9 },
                    "2016": { "enrollment": 400000, "courses": 40, "completionRate": 10 },
                    "2018": { "enrollment": 750000, "courses": 75, "completionRate": 11 },
                    "2020": { "enrollment": 1100000, "courses": 110, "completionRate": 12 },
                    "2022": { "enrollment": 1500000, "courses": 150, "completionRate": 13 },
                    "2024": { "enrollment": 1900000, "courses": 190, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [28.9784, 41.0082] },
            "properties": {
                "name": "Turkish MOOC",
                "type": "MOOC Platform",
                "country": "Turkey",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 500000, "courses": 50, "completionRate": 9 },
                    "2016": { "enrollment": 1200000, "courses": 120, "completionRate": 10 },
                    "2018": { "enrollment": 2200000, "courses": 220, "completionRate": 11 },
                    "2020": { "enrollment": 3500000, "courses": 350, "completionRate": 12 },
                    "2022": { "enrollment": 5000000, "courses": 500, "completionRate": 13 },
                    "2024": { "enrollment": 6500000, "courses": 650, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [30.5234, 50.4501] },
            "properties": {
                "name": "Ukrainian MOOC",
                "type": "MOOC Platform",
                "country": "Ukraine",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 200000, "courses": 20, "completionRate": 10 },
                    "2016": { "enrollment": 500000, "courses": 50, "completionRate": 11 },
                    "2018": { "enrollment": 900000, "courses": 90, "completionRate": 12 },
                    "2020": { "enrollment": 1400000, "courses": 140, "completionRate": 13 },
                    "2022": { "enrollment": 1900000, "courses": 190, "completionRate": 14 },
                    "2024": { "enrollment": 2400000, "courses": 240, "completionRate": 15 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [174.7633, -36.8485] },
            "properties": {
                "name": "New Zealand MOOC",
                "type": "MOOC Platform",
                "country": "New Zealand",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 100000, "courses": 10, "completionRate": 12 },
                    "2016": { "enrollment": 250000, "courses": 25, "completionRate": 13 },
                    "2018": { "enrollment": 450000, "courses": 45, "completionRate": 14 },
                    "2020": { "enrollment": 650000, "courses": 65, "completionRate": 15 },
                    "2022": { "enrollment": 850000, "courses": 85, "completionRate": 16 },
                    "2024": { "enrollment": 1050000, "courses": 105, "completionRate": 17 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-58.3816, -34.6037] },
            "properties": {
                "name": "Argentina Virtual",
                "type": "MOOC Platform",
                "country": "Argentina",
                "yearData": {
                    "2010": { "enrollment": 200000, "courses": 50, "completionRate": 8 },
                    "2012": { "enrollment": 400000, "courses": 100, "completionRate": 9 },
                    "2014": { "enrollment": 700000, "courses": 175, "completionRate": 10 },
                    "2016": { "enrollment": 1100000, "courses": 275, "completionRate": 11 },
                    "2018": { "enrollment": 1600000, "courses": 400, "completionRate": 12 },
                    "2020": { "enrollment": 2200000, "courses": 550, "completionRate": 13 },
                    "2022": { "enrollment": 2800000, "courses": 700, "completionRate": 14 },
                    "2024": { "enrollment": 3400000, "courses": 850, "completionRate": 15 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-70.6693, -33.4489] },
            "properties": {
                "name": "Chilean MOOC",
                "type": "MOOC Platform",
                "country": "Chile",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 150000, "courses": 15, "completionRate": 9 },
                    "2014": { "enrollment": 400000, "courses": 40, "completionRate": 10 },
                    "2016": { "enrollment": 750000, "courses": 75, "completionRate": 11 },
                    "2018": { "enrollment": 1200000, "courses": 120, "completionRate": 12 },
                    "2020": { "enrollment": 1700000, "courses": 170, "completionRate": 13 },
                    "2022": { "enrollment": 2200000, "courses": 220, "completionRate": 14 },
                    "2024": { "enrollment": 2700000, "courses": 270, "completionRate": 15 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-74.0721, 4.7110] },
            "properties": {
                "name": "Colombia Aprende",
                "type": "Educational Platform",
                "country": "Colombia",
                "yearData": {
                    "2010": { "enrollment": 300000, "courses": 80, "completionRate": 15 },
                    "2012": { "enrollment": 600000, "courses": 160, "completionRate": 16 },
                    "2014": { "enrollment": 1000000, "courses": 250, "completionRate": 17 },
                    "2016": { "enrollment": 1500000, "courses": 375, "completionRate": 18 },
                    "2018": { "enrollment": 2100000, "courses": 525, "completionRate": 19 },
                    "2020": { "enrollment": 2800000, "courses": 700, "completionRate": 20 },
                    "2022": { "enrollment": 3500000, "courses": 875, "completionRate": 21 },
                    "2024": { "enrollment": 4200000, "courses": 1050, "completionRate": 22 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-77.0428, -12.0464] },
            "properties": {
                "name": "Peru Educa",
                "type": "Educational Platform",
                "country": "Peru",
                "yearData": {
                    "2010": { "enrollment": 100000, "courses": 40, "completionRate": 12 },
                    "2012": { "enrollment": 250000, "courses": 100, "completionRate": 13 },
                    "2014": { "enrollment": 500000, "courses": 200, "completionRate": 14 },
                    "2016": { "enrollment": 850000, "courses": 340, "completionRate": 15 },
                    "2018": { "enrollment": 1300000, "courses": 520, "completionRate": 16 },
                    "2020": { "enrollment": 1850000, "courses": 740, "completionRate": 17 },
                    "2022": { "enrollment": 2400000, "courses": 960, "completionRate": 18 },
                    "2024": { "enrollment": 3000000, "courses": 1200, "completionRate": 19 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [35.2433, 38.9637] },
            "properties": {
                "name": "Turkish Open University",
                "type": "Online University",
                "country": "Turkey",
                "yearData": {
                    "2010": { "enrollment": 800000, "courses": 350, "completionRate": 42 },
                    "2012": { "enrollment": 950000, "courses": 400, "completionRate": 43 },
                    "2014": { "enrollment": 1100000, "courses": 450, "completionRate": 44 },
                    "2016": { "enrollment": 1300000, "courses": 520, "completionRate": 45 },
                    "2018": { "enrollment": 1500000, "courses": 600, "completionRate": 46 },
                    "2020": { "enrollment": 1750000, "courses": 700, "completionRate": 47 },
                    "2022": { "enrollment": 2000000, "courses": 800, "completionRate": 48 },
                    "2024": { "enrollment": 2250000, "courses": 900, "completionRate": 49 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [36.8219, -1.2921] },
            "properties": {
                "name": "African Virtual University",
                "type": "Online University",
                "country": "Kenya",
                "yearData": {
                    "2010": { "enrollment": 50000, "courses": 80, "completionRate": 38 },
                    "2012": { "enrollment": 80000, "courses": 120, "completionRate": 39 },
                    "2014": { "enrollment": 120000, "courses": 180, "completionRate": 40 },
                    "2016": { "enrollment": 180000, "courses": 270, "completionRate": 41 },
                    "2018": { "enrollment": 250000, "courses": 375, "completionRate": 42 },
                    "2020": { "enrollment": 350000, "courses": 525, "completionRate": 43 },
                    "2022": { "enrollment": 450000, "courses": 675, "completionRate": 44 },
                    "2024": { "enrollment": 580000, "courses": 870, "completionRate": 45 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [28.0473, -26.2041] },
            "properties": {
                "name": "UNISA",
                "type": "Online University",
                "country": "South Africa",
                "yearData": {
                    "2010": { "enrollment": 300000, "courses": 400, "completionRate": 48 },
                    "2012": { "enrollment": 330000, "courses": 430, "completionRate": 49 },
                    "2014": { "enrollment": 360000, "courses": 460, "completionRate": 50 },
                    "2016": { "enrollment": 390000, "courses": 490, "completionRate": 51 },
                    "2018": { "enrollment": 420000, "courses": 520, "completionRate": 52 },
                    "2020": { "enrollment": 450000, "courses": 550, "completionRate": 53 },
                    "2022": { "enrollment": 480000, "courses": 580, "completionRate": 54 },
                    "2024": { "enrollment": 510000, "courses": 610, "completionRate": 55 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [3.3792, 6.5244] },
            "properties": {
                "name": "Nigeria MOOC",
                "type": "MOOC Platform",
                "country": "Nigeria",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 200000, "courses": 20, "completionRate": 7 },
                    "2016": { "enrollment": 500000, "courses": 50, "completionRate": 8 },
                    "2018": { "enrollment": 1000000, "courses": 100, "completionRate": 9 },
                    "2020": { "enrollment": 1800000, "courses": 180, "completionRate": 10 },
                    "2022": { "enrollment": 2700000, "courses": 270, "completionRate": 11 },
                    "2024": { "enrollment": 3600000, "courses": 360, "completionRate": 12 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [32.5825, 0.3476] },
            "properties": {
                "name": "Uganda MOOC",
                "type": "MOOC Platform",
                "country": "Uganda",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 50000, "courses": 5, "completionRate": 6 },
                    "2016": { "enrollment": 150000, "courses": 15, "completionRate": 7 },
                    "2018": { "enrollment": 300000, "courses": 30, "completionRate": 8 },
                    "2020": { "enrollment": 500000, "courses": 50, "completionRate": 9 },
                    "2022": { "enrollment": 750000, "courses": 75, "completionRate": 10 },
                    "2024": { "enrollment": 1000000, "courses": 100, "completionRate": 11 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [85.3240, 27.7172] },
            "properties": {
                "name": "Nepal MOOC",
                "type": "MOOC Platform",
                "country": "Nepal",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 50000, "courses": 10, "completionRate": 8 },
                    "2016": { "enrollment": 150000, "courses": 30, "completionRate": 9 },
                    "2018": { "enrollment": 300000, "courses": 60, "completionRate": 10 },
                    "2020": { "enrollment": 500000, "courses": 100, "completionRate": 11 },
                    "2022": { "enrollment": 750000, "courses": 150, "completionRate": 12 },
                    "2024": { "enrollment": 1000000, "courses": 200, "completionRate": 13 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [90.4125, 23.8103] },
            "properties": {
                "name": "Bangladesh MOOC",
                "type": "MOOC Platform",
                "country": "Bangladesh",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 100000, "courses": 15, "completionRate": 7 },
                    "2016": { "enrollment": 350000, "courses": 50, "completionRate": 8 },
                    "2018": { "enrollment": 750000, "courses": 110, "completionRate": 9 },
                    "2020": { "enrollment": 1300000, "courses": 195, "completionRate": 10 },
                    "2022": { "enrollment": 2000000, "courses": 300, "completionRate": 11 },
                    "2024": { "enrollment": 2800000, "courses": 420, "completionRate": 12 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [79.8612, 6.9271] },
            "properties": {
                "name": "Sri Lanka MOOC",
                "type": "MOOC Platform",
                "country": "Sri Lanka",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 80000, "courses": 10, "completionRate": 9 },
                    "2016": { "enrollment": 200000, "courses": 25, "completionRate": 10 },
                    "2018": { "enrollment": 400000, "courses": 50, "completionRate": 11 },
                    "2020": { "enrollment": 650000, "courses": 80, "completionRate": 12 },
                    "2022": { "enrollment": 900000, "courses": 115, "completionRate": 13 },
                    "2024": { "enrollment": 1200000, "courses": 150, "completionRate": 14 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [96.1951, 16.8661] },
            "properties": {
                "name": "Myanmar MOOC",
                "type": "MOOC Platform",
                "country": "Myanmar",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2016": { "enrollment": 100000, "courses": 10, "completionRate": 7 },
                    "2018": { "enrollment": 300000, "courses": 30, "completionRate": 8 },
                    "2020": { "enrollment": 600000, "courses": 60, "completionRate": 9 },
                    "2022": { "enrollment": 950000, "courses": 95, "completionRate": 10 },
                    "2024": { "enrollment": 1300000, "courses": 130, "completionRate": 11 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [102.1955, 6.1184] },
            "properties": {
                "name": "Malaysia MOOC",
                "type": "MOOC Platform",
                "country": "Malaysia",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 200000, "courses": 20, "completionRate": 11 },
                    "2016": { "enrollment": 500000, "courses": 50, "completionRate": 12 },
                    "2018": { "enrollment": 1000000, "courses": 100, "completionRate": 13 },
                    "2020": { "enrollment": 1600000, "courses": 160, "completionRate": 14 },
                    "2022": { "enrollment": 2200000, "courses": 220, "completionRate": 15 },
                    "2024": { "enrollment": 2800000, "courses": 280, "completionRate": 16 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [114.1095, 22.3964] },
            "properties": {
                "name": "Hong Kong MOOC",
                "type": "MOOC Platform",
                "country": "Hong Kong",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 150000, "courses": 15, "completionRate": 13 },
                    "2014": { "enrollment": 400000, "courses": 40, "completionRate": 14 },
                    "2016": { "enrollment": 750000, "courses": 75, "completionRate": 15 },
                    "2018": { "enrollment": 1200000, "courses": 120, "completionRate": 16 },
                    "2020": { "enrollment": 1700000, "courses": 170, "completionRate": 17 },
                    "2022": { "enrollment": 2200000, "courses": 220, "completionRate": 18 },
                    "2024": { "enrollment": 2700000, "courses": 270, "completionRate": 19 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [120.9605, 23.6978] },
            "properties": {
                "name": "Taiwan MOOC",
                "type": "MOOC Platform",
                "country": "Taiwan",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 300000, "courses": 30, "completionRate": 13 },
                    "2016": { "enrollment": 700000, "courses": 70, "completionRate": 14 },
                    "2018": { "enrollment": 1300000, "courses": 130, "completionRate": 15 },
                    "2020": { "enrollment": 2000000, "courses": 200, "completionRate": 16 },
                    "2022": { "enrollment": 2700000, "courses": 270, "completionRate": 17 },
                    "2024": { "enrollment": 3400000, "courses": 340, "completionRate": 18 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-66.5901, 18.2208] },
            "properties": {
                "name": "Puerto Rico Virtual",
                "type": "MOOC Platform",
                "country": "Puerto Rico",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 50000, "courses": 10, "completionRate": 9 },
                    "2014": { "enrollment": 150000, "courses": 30, "completionRate": 10 },
                    "2016": { "enrollment": 300000, "courses": 60, "completionRate": 11 },
                    "2018": { "enrollment": 500000, "courses": 100, "completionRate": 12 },
                    "2020": { "enrollment": 750000, "courses": 150, "completionRate": 13 },
                    "2022": { "enrollment": 1000000, "courses": 200, "completionRate": 14 },
                    "2024": { "enrollment": 1300000, "courses": 260, "completionRate": 15 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-78.4678, -0.1807] },
            "properties": {
                "name": "Ecuador Virtual",
                "type": "Educational Platform",
                "country": "Ecuador",
                "yearData": {
                    "2010": { "enrollment": 80000, "courses": 30, "completionRate": 11 },
                    "2012": { "enrollment": 200000, "courses": 75, "completionRate": 12 },
                    "2014": { "enrollment": 400000, "courses": 150, "completionRate": 13 },
                    "2016": { "enrollment": 700000, "courses": 260, "completionRate": 14 },
                    "2018": { "enrollment": 1100000, "courses": 410, "completionRate": 15 },
                    "2020": { "enrollment": 1600000, "courses": 600, "completionRate": 16 },
                    "2022": { "enrollment": 2100000, "courses": 785, "completionRate": 17 },
                    "2024": { "enrollment": 2700000, "courses": 1010, "completionRate": 18 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-63.5887, -38.4161] },
            "properties": {
                "name": "Uruguay MOOC",
                "type": "MOOC Platform",
                "country": "Uruguay",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 40000, "courses": 8, "completionRate": 10 },
                    "2014": { "enrollment": 120000, "courses": 24, "completionRate": 11 },
                    "2016": { "enrollment": 250000, "courses": 50, "completionRate": 12 },
                    "2018": { "enrollment": 400000, "courses": 80, "completionRate": 13 },
                    "2020": { "enrollment": 580000, "courses": 115, "completionRate": 14 },
                    "2022": { "enrollment": 760000, "courses": 150, "completionRate": 15 },
                    "2024": { "enrollment": 950000, "courses": 190, "completionRate": 16 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-68.1193, -16.5000] },
            "properties": {
                "name": "Bolivia Virtual",
                "type": "Educational Platform",
                "country": "Bolivia",
                "yearData": {
                    "2010": { "enrollment": 50000, "courses": 20, "completionRate": 9 },
                    "2012": { "enrollment": 120000, "courses": 48, "completionRate": 10 },
                    "2014": { "enrollment": 250000, "courses": 100, "completionRate": 11 },
                    "2016": { "enrollment": 450000, "courses": 180, "completionRate": 12 },
                    "2018": { "enrollment": 700000, "courses": 280, "completionRate": 13 },
                    "2020": { "enrollment": 1000000, "courses": 400, "completionRate": 14 },
                    "2022": { "enrollment": 1350000, "courses": 540, "completionRate": 15 },
                    "2024": { "enrollment": 1750000, "courses": 700, "completionRate": 16 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-57.5759, -25.2637] },
            "properties": {
                "name": "Paraguay Virtual",
                "type": "Educational Platform",
                "country": "Paraguay",
                "yearData": {
                    "2010": { "enrollment": 30000, "courses": 15, "completionRate": 10 },
                    "2012": { "enrollment": 80000, "courses": 40, "completionRate": 11 },
                    "2014": { "enrollment": 180000, "courses": 90, "completionRate": 12 },
                    "2016": { "enrollment": 320000, "courses": 160, "completionRate": 13 },
                    "2018": { "enrollment": 500000, "courses": 250, "completionRate": 14 },
                    "2020": { "enrollment": 720000, "courses": 360, "completionRate": 15 },
                    "2022": { "enrollment": 950000, "courses": 475, "completionRate": 16 },
                    "2024": { "enrollment": 1200000, "courses": 600, "completionRate": 17 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-79.8909, 9.0820] },
            "properties": {
                "name": "Panama Virtual",
                "type": "Educational Platform",
                "country": "Panama",
                "yearData": {
                    "2010": { "enrollment": 25000, "courses": 15, "completionRate": 12 },
                    "2012": { "enrollment": 70000, "courses": 42, "completionRate": 13 },
                    "2014": { "enrollment": 150000, "courses": 90, "completionRate": 14 },
                    "2016": { "enrollment": 270000, "courses": 160, "completionRate": 15 },
                    "2018": { "enrollment": 420000, "courses": 250, "completionRate": 16 },
                    "2020": { "enrollment": 600000, "courses": 360, "completionRate": 17 },
                    "2022": { "enrollment": 800000, "courses": 480, "completionRate": 18 },
                    "2024": { "enrollment": 1020000, "courses": 612, "completionRate": 19 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-84.0907, 9.7489] },
            "properties": {
                "name": "Costa Rica Virtual",
                "type": "Educational Platform",
                "country": "Costa Rica",
                "yearData": {
                    "2010": { "enrollment": 40000, "courses": 20, "completionRate": 14 },
                    "2012": { "enrollment": 100000, "courses": 50, "completionRate": 15 },
                    "2014": { "enrollment": 200000, "courses": 100, "completionRate": 16 },
                    "2016": { "enrollment": 350000, "courses": 175, "completionRate": 17 },
                    "2018": { "enrollment": 530000, "courses": 265, "completionRate": 18 },
                    "2020": { "enrollment": 750000, "courses": 375, "completionRate": 19 },
                    "2022": { "enrollment": 980000, "courses": 490, "completionRate": 20 },
                    "2024": { "enrollment": 1240000, "courses": 620, "completionRate": 21 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-88.8965, 13.7942] },
            "properties": {
                "name": "El Salvador Virtual",
                "type": "Educational Platform",
                "country": "El Salvador",
                "yearData": {
                    "2010": { "enrollment": 30000, "courses": 18, "completionRate": 10 },
                    "2012": { "enrollment": 80000, "courses": 48, "completionRate": 11 },
                    "2014": { "enrollment": 170000, "courses": 100, "completionRate": 12 },
                    "2016": { "enrollment": 300000, "courses": 180, "completionRate": 13 },
                    "2018": { "enrollment": 470000, "courses": 280, "completionRate": 14 },
                    "2020": { "enrollment": 670000, "courses": 400, "completionRate": 15 },
                    "2022": { "enrollment": 890000, "courses": 530, "completionRate": 16 },
                    "2024": { "enrollment": 1130000, "courses": 680, "completionRate": 17 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-87.2068, 12.8654] },
            "properties": {
                "name": "Nicaragua Virtual",
                "type": "Educational Platform",
                "country": "Nicaragua",
                "yearData": {
                    "2010": { "enrollment": 20000, "courses": 12, "completionRate": 9 },
                    "2012": { "enrollment": 60000, "courses": 36, "completionRate": 10 },
                    "2014": { "enrollment": 140000, "courses": 84, "completionRate": 11 },
                    "2016": { "enrollment": 260000, "courses": 156, "completionRate": 12 },
                    "2018": { "enrollment": 410000, "courses": 246, "completionRate": 13 },
                    "2020": { "enrollment": 590000, "courses": 354, "completionRate": 14 },
                    "2022": { "enrollment": 790000, "courses": 474, "completionRate": 15 },
                    "2024": { "enrollment": 1010000, "courses": 606, "completionRate": 16 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-86.2419, 12.1364] },
            "properties": {
                "name": "Honduras Virtual",
                "type": "Educational Platform",
                "country": "Honduras",
                "yearData": {
                    "2010": { "enrollment": 25000, "courses": 15, "completionRate": 9 },
                    "2012": { "enrollment": 70000, "courses": 42, "completionRate": 10 },
                    "2014": { "enrollment": 150000, "courses": 90, "completionRate": 11 },
                    "2016": { "enrollment": 280000, "courses": 168, "completionRate": 12 },
                    "2018": { "enrollment": 440000, "courses": 264, "completionRate": 13 },
                    "2020": { "enrollment": 630000, "courses": 378, "completionRate": 14 },
                    "2022": { "enrollment": 840000, "courses": 504, "completionRate": 15 },
                    "2024": { "enrollment": 1070000, "courses": 642, "completionRate": 16 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-90.2308, 15.7835] },
            "properties": {
                "name": "Guatemala Virtual",
                "type": "Educational Platform",
                "country": "Guatemala",
                "yearData": {
                    "2010": { "enrollment": 35000, "courses": 20, "completionRate": 10 },
                    "2012": { "enrollment": 95000, "courses": 55, "completionRate": 11 },
                    "2014": { "enrollment": 200000, "courses": 115, "completionRate": 12 },
                    "2016": { "enrollment": 370000, "courses": 210, "completionRate": 13 },
                    "2018": { "enrollment": 580000, "courses": 330, "completionRate": 14 },
                    "2020": { "enrollment": 830000, "courses": 475, "completionRate": 15 },
                    "2022": { "enrollment": 1100000, "courses": 630, "completionRate": 16 },
                    "2024": { "enrollment": 1400000, "courses": 800, "completionRate": 17 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-88.4977, 17.1899] },
            "properties": {
                "name": "Belize Virtual",
                "type": "Educational Platform",
                "country": "Belize",
                "yearData": {
                    "2010": { "enrollment": 5000, "courses": 8, "completionRate": 11 },
                    "2012": { "enrollment": 15000, "courses": 24, "completionRate": 12 },
                    "2014": { "enrollment": 35000, "courses": 56, "completionRate": 13 },
                    "2016": { "enrollment": 65000, "courses": 104, "completionRate": 14 },
                    "2018": { "enrollment": 100000, "courses": 160, "completionRate": 15 },
                    "2020": { "enrollment": 145000, "courses": 232, "completionRate": 16 },
                    "2022": { "enrollment": 195000, "courses": 312, "completionRate": 17 },
                    "2024": { "enrollment": 250000, "courses": 400, "completionRate": 18 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [21.0059, 52.0000] },
            "properties": {
                "name": "Codecademy",
                "type": "Tech Training",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 5000000, "courses": 20, "completionRate": 22 },
                    "2014": { "enrollment": 12000000, "courses": 45, "completionRate": 23 },
                    "2016": { "enrollment": 25000000, "courses": 80, "completionRate": 24 },
                    "2018": { "enrollment": 40000000, "courses": 120, "completionRate": 25 },
                    "2020": { "enrollment": 50000000, "courses": 150, "completionRate": 26 },
                    "2022": { "enrollment": 60000000, "courses": 180, "completionRate": 27 },
                    "2024": { "enrollment": 70000000, "courses": 210, "completionRate": 28 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-122.0312, 37.3318] },
            "properties": {
                "name": "Skillshare",
                "type": "Creative Learning",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 100000, "courses": 500, "completionRate": 18 },
                    "2014": { "enrollment": 1000000, "courses": 5000, "completionRate": 19 },
                    "2016": { "enrollment": 3000000, "courses": 15000, "completionRate": 20 },
                    "2018": { "enrollment": 7000000, "courses": 28000, "completionRate": 21 },
                    "2020": { "enrollment": 12000000, "courses": 40000, "completionRate": 22 },
                    "2022": { "enrollment": 15000000, "courses": 50000, "completionRate": 23 },
                    "2024": { "enrollment": 18000000, "courses": 60000, "completionRate": 24 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-122.2711, 37.8044] },
            "properties": {
                "name": "Treehouse",
                "type": "Tech Training",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 50000, "courses": 30, "completionRate": 20 },
                    "2014": { "enrollment": 250000, "courses": 90, "completionRate": 21 },
                    "2016": { "enrollment": 600000, "courses": 180, "completionRate": 22 },
                    "2018": { "enrollment": 1000000, "courses": 300, "completionRate": 23 },
                    "2020": { "enrollment": 1400000, "courses": 400, "completionRate": 24 },
                    "2022": { "enrollment": 1700000, "courses": 480, "completionRate": 25 },
                    "2024": { "enrollment": 2000000, "courses": 560, "completionRate": 26 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-0.0755, 51.5074] },
            "properties": {
                "name": "Udacity Nanodegree",
                "type": "Professional Certification",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 500000, "courses": 5, "completionRate": 15 },
                    "2014": { "enrollment": 1500000, "courses": 15, "completionRate": 16 },
                    "2016": { "enrollment": 3000000, "courses": 35, "completionRate": 17 },
                    "2018": { "enrollment": 5000000, "courses": 60, "completionRate": 18 },
                    "2020": { "enrollment": 6500000, "courses": 85, "completionRate": 19 },
                    "2022": { "enrollment": 8000000, "courses": 110, "completionRate": 20 },
                    "2024": { "enrollment": 9500000, "courses": 135, "completionRate": 21 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-73.9866, 40.7306] },
            "properties": {
                "name": "Coursera Plus",
                "type": "Subscription Learning",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2016": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2018": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2020": { "enrollment": 2000000, "courses": 5000, "completionRate": 25 },
                    "2022": { "enrollment": 4000000, "courses": 6000, "completionRate": 26 },
                    "2024": { "enrollment": 6500000, "courses": 7000, "completionRate": 27 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-122.3320, 47.6205] },
            "properties": {
                "name": "Brilliant.org",
                "type": "Interactive Learning",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 100000, "courses": 30, "completionRate": 28 },
                    "2014": { "enrollment": 500000, "courses": 70, "completionRate": 29 },
                    "2016": { "enrollment": 1500000, "courses": 120, "completionRate": 30 },
                    "2018": { "enrollment": 3000000, "courses": 180, "completionRate": 31 },
                    "2020": { "enrollment": 5000000, "courses": 250, "completionRate": 32 },
                    "2022": { "enrollment": 7000000, "courses": 320, "completionRate": 33 },
                    "2024": { "enrollment": 9000000, "courses": 400, "completionRate": 34 }
                }
            }
        },
        {
            "type": "Feature",
            "geometry": { "type": "Point", "coordinates": [-122.4783, 37.8199] },
            "properties": {
                "name": "MasterClass",
                "type": "Expert-led Learning",
                "country": "USA",
                "yearData": {
                    "2010": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2012": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2014": { "enrollment": 0, "courses": 0, "completionRate": 0 },
                    "2016": { "enrollment": 500000, "courses": 30, "completionRate": 35 },
                    "2018": { "enrollment": 2000000, "courses": 80, "completionRate": 36 },
                    "2020": { "enrollment": 5000000, "courses": 150, "completionRate": 37 },
                    "2022": { "enrollment": 8000000, "courses": 200, "completionRate": 38 },
                    "2024": { "enrollment": 12000000, "courses": 250, "completionRate": 39 }
                }
            }
        }
    ]
};
