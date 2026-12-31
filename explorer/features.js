// The feature list shown by index.html. Add or edit entries here.
//
// app    'gev' (God's Eye View) or 'wv' (WorldView)
// key    omitted = works with no key; { need } = required; { extra } = optional upgrade
// view   [lat, lon, altitude in metres, pitch in degrees]
// layers GEV: layer tokens from src/data/layerStateTokenReservations.json
//        WV:  flights, satellites, earthquakes, traffic, cctv, ships
// look   GEV: normal flir nvg crt noir anime · WV: none crt nvg flir
// query  GEV only: extra query string, opened instead of a view

const WORLD = [20, 0, 20000000, -90];
const USA = [39, -98, 5500000, -90];
const LONDON = [51.5, -0.12, 60000, -90];

export const FEATURES = [
  // Air and space
  { id: 'flights', app: 'gev', group: 'Air and space', name: 'Live flights', what: 'Thousands of live aircraft on real telemetry.', try: 'Click a plane to lock on and see its trail and card.', layers: ['f'], view: [51.2, 0, 900000, -90], key: { extra: 'OpenSky (more polling)' } },
  { id: 'cockpit', app: 'gev', group: 'Air and space', name: 'Cockpit view', what: 'Ride inside a tracked flight.', try: 'Click a plane, then press COCKPIT on its card.', layers: ['f'], view: [40.6, -73.8, 90000, -60] },
  { id: 'military', app: 'gev', group: 'Air and space', name: 'Military flights', what: 'Military ADS-B traffic in amber, emergencies in red.', try: 'Click an amber contact for its details.', layers: ['m'], view: USA },
  { id: 'satellites', app: 'gev', group: 'Air and space', name: 'Satellites', what: 'About 1,600 objects in seven classes, with orbits.', try: 'Click the ISS, then press Follow. Switch Starlink on in its layer row.', layers: ['s'], view: WORLD },
  { id: 'launches', app: 'gev', group: 'Air and space', name: 'Space missions', what: 'Rocket launches over a rolling 30 days.', try: 'Click a launch site for payload, stages and recovery.', layers: ['x'], view: USA, key: { extra: 'Launch Library 2 (paid, higher limits)' } },
  { id: 'gnss', app: 'gev', group: 'Air and space', name: 'GNSS integrity', what: 'Regional GPS accuracy scores from aircraft.', try: 'Compare regions. A poor score does not prove jamming.', layers: ['3'], view: [45, 30, 5000000, -90] },
  { id: 'airspace', app: 'gev', group: 'Air and space', name: 'Restricted airspace (US)', what: 'FAA prohibited and restricted zones.', try: 'Select a zone for altitude range and times of use.', layers: ['8'], view: [37, -115, 1200000, -90] },
  { id: 'tfr', app: 'gev', group: 'Air and space', name: 'Temporary flight restrictions (US)', what: 'Active zones are solid, upcoming ones dashed.', try: 'Select one for heights and start and end times.', layers: ['03'], view: USA },

  // Sea
  { id: 'vessels', app: 'gev', group: 'Sea', name: 'Live vessels', what: 'Ships worldwide from AIS.', try: 'Needs an existing AISStream key; the provider says the service ends on 31 Dec 2026.', layers: ['a'], view: [51, 1.5, 300000, -90], key: { need: 'AISStream (sign-ups closed)' } },
  { id: 'seamarks', app: 'gev', group: 'Sea', name: 'Sea marks', what: 'Buoys, lights and channels from OpenSeaMap.', try: 'Zoom into a harbour entrance.', layers: ['6'], view: [51.95, 4.05, 25000, -90] },
  { id: 'wrecks', app: 'gev', group: 'Sea', name: 'Shipwrecks', what: 'About 7,000 wrecks in European waters.', try: 'Click a wreck for its record.', layers: ['01'], view: [54, 3, 1500000, -90] },
  { id: 'cables', app: 'gev', group: 'Sea', name: 'Submarine cables', what: 'The undersea cables that carry the internet.', try: 'Click a cable to see its name.', layers: ['u'], view: [30, -40, 12000000, -90] },

  // Ground
  { id: 'traffic', app: 'gev', group: 'Ground', name: 'Street traffic', what: 'Simulated cars on real roads.', try: 'Zoom to street level. Single cars are not live observations.', layers: ['t'], view: [40.755, -73.985, 2500, -60], key: { extra: 'TomTom (live speeds)' } },
  { id: 'transit', app: 'gev', group: 'Ground', name: 'Transit', what: 'Live buses, trams, metros and ferries.', try: 'Click a bus in Boston and watch its trail.', layers: ['j'], view: [42.355, -71.06, 9000, -70] },
  { id: 'rail', app: 'gev', group: 'Ground', name: 'Rail', what: 'Live trains in the US, Australia and parts of Europe and Asia.', try: 'Click a train for its route.', layers: ['02'], view: [61.5, 25, 900000, -90] },
  { id: 'bikes', app: 'gev', group: 'Ground', name: 'Bikeshare', what: 'Live bike and dock availability.', try: 'Click a station for its counts.', layers: ['b'], view: [40.74, -73.99, 6000, -80] },
  { id: 'directions', app: 'gev', group: 'Ground', name: 'Directions', what: 'Drive, walk or cycle routes on the terrain.', try: 'Click point A, then B, then fly the route.', layers: ['n'], view: [30.27, -97.743, 6000, -70] },
  { id: 'datacenters', app: 'gev', group: 'Ground', name: 'Datacenters', what: 'Mapped datacenters worldwide.', try: 'Look at Northern Virginia, then click a site.', layers: ['d'], view: [39.02, -77.45, 60000, -80] },
  { id: 'dams', app: 'gev', group: 'Ground', name: 'Dams', what: 'Mapped dams with capacity.', try: 'Click a dam for its details.', layers: ['q'], view: USA },
  { id: 'installations', app: 'gev', group: 'Ground', name: 'Mapped installations', what: 'Military sites from community mapping; incomplete.', try: 'Pan the map; sites load for the view.', layers: ['i'], view: [32.8, -117.15, 80000, -80] },
  { id: 'pistes', app: 'gev', group: 'Ground', name: 'Ski pistes', what: 'Ski runs and lifts.', try: 'Tilt the view to see runs on the mountains.', layers: ['7'], view: [45.92, 6.87, 18000, -50] },

  // Cameras and imagery
  { id: 'cctv', app: 'gev', group: 'Cameras and imagery', name: 'Public cameras', what: 'Public traffic cameras projected into the 3D scene.', try: 'Click a camera, then cycle coverage to VIEWSHED.', layers: ['c'], view: [30.27, -97.743, 4000, -60] },
  { id: 'alpr', app: 'gev', group: 'Cameras and imagery', name: 'Mapped ALPR cameras', what: 'Where licence-plate readers are mapped. No plate data.', try: 'Zoom to a city and use Show nearest.', layers: ['p'], view: [33.75, -84.39, 25000, -80] },
  { id: 'street', app: 'gev', group: 'Cameras and imagery', name: 'Street level', what: 'Street photos from four providers.', try: 'Pick a provider chip, then click a photo point.', layers: ['0'], view: [48.857, 2.352, 2500, -80], key: { extra: 'Mapillary, Google Maps' } },
  { id: 'recent', app: 'gev', group: 'Cameras and imagery', name: 'Recent satellite imagery', what: 'Recent Sentinel-2 images of any area.', try: 'Draw a box and choose a clear day.', layers: ['1'], view: [36.1, -112.1, 60000, -80] },

  // Weather and nature
  { id: 'wind', app: 'gev', group: 'Weather and nature', name: 'Wind', what: 'Animated forecast wind.', try: 'Switch the colour field to temperature or pressure.', layers: ['k'], view: [35, -40, 12000000, -90] },
  { id: 'radar', app: 'gev', group: 'Weather and nature', name: 'Rain radar (US)', what: 'Observed rain on a replayable timeline.', try: 'Scrub the timeline back.', layers: ['v'], view: USA },
  { id: 'clouds', app: 'gev', group: 'Weather and nature', name: 'Satellite clouds', what: 'Cloud imagery from weather satellites.', try: 'Switch between Clouds only and Full image.', layers: ['o'], view: [20, -80, 12000000, -90] },
  { id: 'lightning', app: 'gev', group: 'Weather and nature', name: 'Lightning', what: 'Lightning density, Americas and Pacific.', try: 'Combine it with clouds.', layers: ['l'], view: [5, -75, 9000000, -90] },
  { id: 'cyclones', app: 'gev', group: 'Weather and nature', name: 'Cyclones', what: 'Storm positions, tracks and forecast cones.', try: 'Click a storm. Empty when none are active.', layers: ['y'], view: WORLD },
  { id: 'quakes', app: 'gev', group: 'Weather and nature', name: 'Earthquakes', what: 'Worldwide quakes from the last 24 hours.', try: 'Click one for magnitude and depth.', layers: ['e'], view: [10, 150, 18000000, -90] },
  { id: 'fires', app: 'gev', group: 'Weather and nature', name: 'Active fires', what: 'NASA fire detections from the last 24 hours.', try: 'Add the free key under POWER UP first.', layers: ['w'], view: WORLD, key: { need: 'NASA FIRMS (free)' } },
  { id: 'perimeters', app: 'gev', group: 'Weather and nature', name: 'Fire perimeters (US)', what: 'Mapped wildfire boundaries.', try: 'Click one for size and containment.', layers: ['2'], view: [39, -115, 3000000, -90] },
  { id: 'air', app: 'gev', group: 'Weather and nature', name: 'Air quality', what: 'A keyless estimate, plus stations with a key.', try: 'Move the map and read Inspect.', layers: ['4'], view: [28.6, 77.2, 400000, -90], key: { extra: 'OpenAQ (stations)' } },
  { id: 'wildlife', app: 'gev', group: 'Weather and nature', name: 'Wildlife sightings', what: 'Wildlife seen in the last 48 hours.', try: 'Zoom in for photo cards.', layers: ['9'], view: [48.5, -123, 300000, -90] },

  // News and media
  { id: 'news', app: 'gev', group: 'News and media', name: 'News on the map', what: 'Conflict reports from the last 24 hours. Places can be wrong.', try: 'Open the News list and narrow the hours.', layers: ['00'], view: [30, 35, 6000000, -90], key: { extra: 'World News API, Liveuamap' } },
  { id: 'ghostmaps', app: 'gev', group: 'News and media', name: 'S2 GhostMaps', what: "S2 Underground's public intelligence maps.", try: 'Pick a product in the layer row.', layers: ['5'], view: WORLD },
  { id: 'radio', app: 'gev', group: 'News and media', name: 'World radio', what: 'Live stations with an analog tuner.', try: 'Drag the needle; the globe flies to each station.', layers: ['r'], view: [48, 10, 4000000, -90] },

  // Looks and tools
  { id: 'flir', app: 'gev', group: 'Looks and tools', name: 'Sensor looks', what: 'Thermal, night vision, CRT, noir and anime.', try: 'Press 1 to 6 to switch looks.', layers: ['f'], view: [40.7, -74, 60000, -50], look: 'flir' },
  { id: 'detect', app: 'gev', group: 'Looks and tools', name: 'Detection overlay', what: 'Boxes and IDs on everything in view.', try: 'Press D to cycle density and H to hide the HUD.', layers: ['f', 'm'], view: [51.47, -0.45, 60000, -50], look: 'nvg', detect: true },
  { id: 'draw', app: 'gev', group: 'Looks and tools', name: 'Draw and annotate', what: 'Areas, lines and pins on the globe.', try: 'Open TOOLS, then Draw. Double-click to finish a shape.', layers: [], view: [48.858, 2.294, 3000, -60] },
  { id: 'stories', app: 'gev', group: 'Looks and tools', name: 'Stories', what: 'Guided stories played on the globe.', try: 'Pick a story from the list.', query: 'stories=explore' },
  { id: 'director', app: 'gev', group: 'Looks and tools', name: 'Director mode', what: 'Record and play camera tours.', try: 'Open AUTHORING and play the Orbital Watch scene.', layers: ['s'], view: WORLD },
  { id: 'library', app: 'gev', group: 'Looks and tools', name: 'Data library', what: 'Extra regional and niche layers.', try: 'Data Layers, then Browse data library.', layers: [], view: WORLD },
  { id: 'share', app: 'gev', group: 'Looks and tools', name: 'Share links', what: 'Your exact view as a link.', try: 'Use the share button. A teammate needs the app running too.', layers: ['f'], view: LONDON },
  { id: 'voice', app: 'gev', group: 'Looks and tools', name: 'Voice and chat', what: 'Ask questions and control the globe.', try: '“How many flights are over Texas right now?”', layers: ['f'], view: USA, key: { need: 'OpenAI (paid) or Gemini' } },
  { id: 'photoreal', app: 'gev', group: 'Looks and tools', name: 'Photorealistic 3D cities', what: 'Google 3D cities.', try: 'Add the token under POWER UP first.', layers: [], view: [40.7, -74.02, 1500, -25], map: 'photoreal', key: { need: 'Cesium ion (free, personal use)' } },

  // WorldView
  { id: 'wv-flights', app: 'wv', group: 'WorldView', name: 'Global flights', what: 'Global aircraft, with filters by altitude.', try: 'Click a plane to lock on. Esc releases it.', layers: ['flights'], view: LONDON.with(2, 900000) },
  { id: 'wv-routes', app: 'wv', group: 'WorldView', name: 'Flight routes', what: 'Arcs between origin and destination.', try: 'Toggle altitude bands in the left panel.', layers: ['flights'], view: [48, 5, 3000000], paths: true },
  { id: 'wv-sats', app: 'wv', group: 'WorldView', name: 'Satellite orbits', what: 'Orbit paths and ground tracks.', try: 'Filter to the ISS only.', layers: ['satellites'], view: WORLD, paths: true },
  { id: 'wv-quakes', app: 'wv', group: 'WorldView', name: 'Earthquakes', what: 'Pulsing markers sized by magnitude.', try: 'Click one to fly to the epicentre.', layers: ['earthquakes'], view: [10, 150, 18000000] },
  { id: 'wv-traffic', app: 'wv', group: 'WorldView', name: 'Street traffic', what: 'Simulated vehicles on real roads.', try: 'Stay close to the city; roads load for the view.', layers: ['traffic'], view: [-33.8688, 151.2093, 4000] },
  { id: 'wv-cctv', app: 'wv', group: 'WorldView', name: 'CCTV wall', what: 'A grid of London and Austin cameras.', try: 'Pick a camera, then FLY TO.', layers: ['cctv'], view: LONDON, key: { extra: 'Transport NSW (Sydney)' } },
  { id: 'wv-ships', app: 'wv', group: 'WorldView', name: 'Naval AIS', what: 'Ships coloured by type.', try: 'Needs the same AISStream key, in worldview/server/.env.', layers: ['ships'], view: [51, 1.5, 300000], key: { need: 'AISStream (sign-ups closed)' } },
  { id: 'wv-looks', app: 'wv', group: 'WorldView', name: 'Optics modes', what: 'CRT, night vision and thermal.', try: 'Switch optics in the left panel.', layers: ['flights', 'satellites'], view: WORLD, look: 'nvg' },
  { id: 'wv-boot', app: 'wv', group: 'WorldView', name: 'Full experience', what: 'Boot sequence, sound and the live intel feed.', try: 'Follow the boot screen, then watch the feed on the right.', boot: true },
];
