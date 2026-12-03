export const TRIPS = [
 {
  "request": "One-way from Seoul to Kuala Lumpur on 11 October 2027 for one adult, economy.",
  "summary": "One-way · 1 adult · Economy",
  "travellers": 1,
  "flights": [
   {
    "from": "Seoul",
    "to": "Kuala Lumpur",
    "date": "2027-10-11"
   }
  ],
  "fares": [
   {
    "price": 327800,
    "airline": "Philippine Airlines",
    "legs": [
     {
      "from": "ICN",
      "to": "KUL",
      "depart": "2027-10-11T08:15",
      "arrive": "2027-10-11T17:40",
      "minutes": 625,
      "via": {
       "code": "MNL",
       "name": "Manila"
      }
     }
    ]
   },
   {
    "price": 379000,
    "airline": "China Airlines",
    "legs": [
     {
      "from": "ICN",
      "to": "KUL",
      "depart": "2027-10-11T08:00",
      "arrive": "2027-10-11T15:35",
      "minutes": 515,
      "via": {
       "code": "TPE",
       "name": "Taipei"
      }
     }
    ]
   },
   {
    "price": 380500,
    "airline": "Malaysia Airlines",
    "legs": [
     {
      "from": "ICN",
      "to": "KUL",
      "depart": "2027-10-11T12:00",
      "arrive": "2027-10-11T17:40",
      "minutes": 400,
      "via": null
     }
    ]
   },
   {
    "price": 445800,
    "airline": "Korean Air",
    "legs": [
     {
      "from": "ICN",
      "to": "KUL",
      "depart": "2027-10-11T09:05",
      "arrive": "2027-10-11T14:40",
      "minutes": 395,
      "via": null
     }
    ]
   },
   {
    "price": 466000,
    "airline": "Korean Air",
    "legs": [
     {
      "from": "ICN",
      "to": "KUL",
      "depart": "2027-10-11T17:30",
      "arrive": "2027-10-11T23:15",
      "minutes": 405,
      "via": null
     }
    ]
   }
  ]
 },
 {
  "request": "Return trip from Seoul to Madrid, two adults, economy, leaving 6 October 2027 and coming back 18 October.",
  "summary": "Return · 2 adults · Economy",
  "travellers": 2,
  "flights": [
   {
    "from": "Seoul",
    "to": "Madrid",
    "date": "2027-10-06"
   },
   {
    "from": "Madrid",
    "to": "Seoul",
    "date": "2027-10-18"
   }
  ],
  "fares": [
   {
    "price": 2364700,
    "airline": "LOT Polish Airlines",
    "legs": [
     {
      "from": "ICN",
      "to": "MAD",
      "depart": "2027-10-06T10:50",
      "arrive": "2027-10-06T22:35",
      "minutes": 1125,
      "via": {
       "code": "WAW",
       "name": "Warsaw"
      }
     },
     {
      "from": "MAD",
      "to": "ICN",
      "depart": "2027-10-18T12:35",
      "arrive": "2027-10-19T12:15",
      "minutes": 1000,
      "via": {
       "code": "WAW",
       "name": "Warsaw"
      }
     }
    ]
   },
   {
    "price": 2571100,
    "airline": "Austrian Airlines",
    "legs": [
     {
      "from": "ICN",
      "to": "MAD",
      "depart": "2027-10-06T11:45",
      "arrive": "2027-10-06T22:45",
      "minutes": 1080,
      "via": {
       "code": "VIE",
       "name": "Vienna"
      }
     },
     {
      "from": "MAD",
      "to": "ICN",
      "depart": "2027-10-18T14:40",
      "arrive": "2027-10-19T13:45",
      "minutes": 965,
      "via": {
       "code": "VIE",
       "name": "Vienna"
      }
     }
    ]
   },
   {
    "price": 3054100,
    "airline": "Swiss",
    "legs": [
     {
      "from": "ICN",
      "to": "MAD",
      "depart": "2027-10-06T12:20",
      "arrive": "2027-10-06T22:05",
      "minutes": 1005,
      "via": {
       "code": "ZRH",
       "name": "Zurich"
      }
     },
     {
      "from": "MAD",
      "to": "ICN",
      "depart": "2027-10-18T12:15",
      "arrive": "2027-10-19T11:00",
      "minutes": 945,
      "via": {
       "code": "ZRH",
       "name": "Zurich"
      }
     }
    ]
   },
   {
    "price": 3791900,
    "airline": "Korean Air",
    "legs": [
     {
      "from": "ICN",
      "to": "MAD",
      "depart": "2027-10-06T13:55",
      "arrive": "2027-10-06T21:30",
      "minutes": 875,
      "via": null
     },
     {
      "from": "MAD",
      "to": "ICN",
      "depart": "2027-10-18T21:10",
      "arrive": "2027-10-19T17:35",
      "minutes": 805,
      "via": null
     }
    ]
   }
  ]
 },
 {
  "request": "Seoul to Vancouver on 20 November 2027, one way. One adult in business class, nonstop flights only.",
  "summary": "One-way · 1 adult · Business · Nonstop only",
  "travellers": 1,
  "flights": [
   {
    "from": "Seoul",
    "to": "Vancouver",
    "date": "2027-11-20"
   }
  ],
  "fares": [
   {
    "price": 4283100,
    "airline": "Air Canada",
    "legs": [
     {
      "from": "ICN",
      "to": "YVR",
      "depart": "2027-11-20T17:00",
      "arrive": "2027-11-20T10:20",
      "minutes": 620,
      "via": null
     }
    ]
   },
   {
    "price": 4920600,
    "airline": "Korean Air",
    "legs": [
     {
      "from": "ICN",
      "to": "YVR",
      "depart": "2027-11-20T19:00",
      "arrive": "2027-11-20T12:05",
      "minutes": 605,
      "via": null
     }
    ]
   }
  ]
 }
];
