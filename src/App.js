import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Switch, Link, useParams } from 'react-router-dom';
import { Map, Marker } from "pigeon-maps"
import SignUpForm from './signup.js';
import LoginForm from './login.js';
import './App.css';

function Home({ loggedIn }) {
  return (
    <div>
      <h2>Welcome to Volcanoes of the World!</h2>
      {loggedIn && <p>You are currently logged in.</p>}
    </div>
  );
}


// Volcano List -----------------------------------------------------

function VolcanoList({ countries }) {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [volcanoes, setVolcanoes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage] = useState(8);
  const [selectedRange, setSelectedRange] = useState('');

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  
  const fetchVolcanoes = async (country, range) => {
    try {
      let url = `http://4.237.58.241:3000/volcanoes?country=${country}`;
      if (range) {
        url += `&populatedWithin=${range}`;
      }
      const response = await fetch(url);
      const data = await response.json();
      setVolcanoes(data);
    } catch (error) {
      console.error('Error fetching volcanoes:', error);
    }
  };


  const handleChange = (event) => {
    const selectedCountry = event.target.value;
    setSelectedCountry(selectedCountry);
    setCurrentPage(1);
    fetchVolcanoes(selectedCountry, selectedRange); 
  };


  const handleRangeChange = (event) => {
    const selectedRange = event.target.value;
    setSelectedRange(selectedRange);
    setCurrentPage(1);
    if (selectedCountry) {
      fetchVolcanoes(selectedCountry, selectedRange);
    }
  };

  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = volcanoes.length > 0 ? volcanoes.slice(indexOfFirstEntry, indexOfLastEntry) : [];

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(volcanoes.length / entriesPerPage); i++) {
    pageNumbers.push(i);
  }

  const renderPaginationButtons = () => {
    return (
      <div className="pagination">
        {pageNumbers.map((number) => (
          <button key={number} onClick={() => paginate(number)} className={currentPage === number ? 'active' : ''}>
            {number}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div style={{ marginTop: '-10px' }}>
      <h2 style={{ marginBottom: '0px' }}>Explore volcanoes</h2>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
        <p style={{ marginRight: '10px' }}>Country:</p>
        <select value={selectedCountry} onChange={handleChange} style={{ width: '200px' }}>
          <option value="">Select a country</option>
          {countries.map((country, index) => (
            <option key={index} value={country}>
              {country}
            </option>
          ))}
        </select>
        <p style={{ margin: '0px 10px' }}>Populated within:</p>
        <select value={selectedRange} onChange={handleRangeChange} style={{ width: '100px' }}>
          <option value="">Select range</option>
          <option value="5km">5km</option>
          <option value="10km">10km</option>
          <option value="30km">30km</option>
          <option value="100km">100km</option>
        </select>
      </div>
      {selectedCountry && (
        <table className="volcano-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Region</th>
              <th>Subregion</th>
            </tr>
          </thead>
          <tbody>
              {currentEntries.map((volcano, index) => (
                <tr key={index}>
                  <td><Link to={`/volcano/${volcano.id}`}>{volcano.name}</Link></td>
                  <td>{volcano.region}</td>
                  <td>{volcano.subregion}</td>
                </tr>
              ))}
            </tbody>
        </table>
      )}
      {renderPaginationButtons()}
    </div>
  );
}


// Individual Volcano --------------------------------------------------

function IndividualVolcano({ loggedIn }) {
  const { id } = useParams(); 
  const [volcanoData, setVolcanoData] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchVolcanoData = async () => {
      try {
        const token = localStorage.getItem('token');
        const requestOptions = {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        };
  
        
        if (token) {
          requestOptions.headers.Authorization = `Bearer ${token}`;
        }
  
        const response = await fetch(`http://4.237.58.241:3000/volcano/${id}`, requestOptions);
        const data = await response.json();
  
        if (response.ok) {
          setVolcanoData(data);
        } else {
          console.error('Error fetching volcano data:', data.message);
        }
      } catch (error) {
        console.error('Error fetching volcano data:', error);
      } finally {
        setLoading(false);
      }
    };
  
    fetchVolcanoData();
  }, []);
  
  
  // console.log('volcanoData:', volcanoData);
  
  return (
    <div>
      <Link to="/volcanoList">&lt; Back</Link>
      <div style={{ display: 'flex' }}>
      {volcanoData && (
        <div style={{ flex: 1 }}>
          <h2>{volcanoData.name}</h2>
          <p style={{ marginBottom: '-5px' }}>Country: {volcanoData.country}</p>
          <p style={{ marginBottom: '-5px' }}>Region: {volcanoData.region}</p>
          <p style={{ marginBottom: '-5px' }}>Subregion: {volcanoData.subregion}</p>
          <p style={{ marginBottom: '-5px' }}>Last Eruption: {volcanoData.last_eruption}</p>
          <p style={{ marginBottom: '-5px' }}>Summit: {volcanoData.summit}</p>
          <p style={{ marginBottom: '-5px' }}>Elevation: {volcanoData.elevation}</p>
          <p style={{ marginBottom: '-5px' }}>Latitude: {volcanoData.latitude}</p>
          <p style={{ marginBottom: '-5px' }}>Longitude: {volcanoData.longitude}</p>
          <p style={{ marginBottom: '-5px' }}>Population Density (5km): {volcanoData.population_5km}</p>
          <p style={{ marginBottom: '-5px' }}>Population Density (10km): {volcanoData.population_10km}</p>
          <p style={{ marginBottom: '-5px' }}>Population Density (30km): {volcanoData.population_30km}</p>
          <p style={{ marginBottom: '-5px' }}>Population Density (100km): {volcanoData.population_100km}</p>
        </div>
      )}

      {volcanoData && (
        <div style={{ flex: 0.5 }}>
          <Map height={300} width={363} defaultCenter={[0, 0]} defaultZoom={0.5}>
            <Marker width={40} anchor={clampMarkerPosition([volcanoData.latitude, volcanoData.longitude])} style={{ color: 'red' }} />
          </Map>
        </div>
      )}
    </div>
    </div>
  );  
}


function clampMarkerPosition([latitude, longitude]) {
  const mapBounds = {
    north: 90,
    south: -90,
    east: 180,
    west: -180,
  };

  const clampedLatitude = Math.min(Math.max(latitude, mapBounds.south), mapBounds.north);
  const clampedLongitude = Math.min(Math.max(longitude, mapBounds.west), mapBounds.east);

  return [clampedLatitude, clampedLongitude];
}

// App ---------------------------------------------------

function App() {
  const [successMessage, setSuccessMessage] = useState('');
  const [countries, setCountries] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
       
        const countriesResponse = await fetch('http://4.237.58.241:3000/countries');
        const countriesData = await countriesResponse.json();
        setCountries(countriesData);

        const token = localStorage.getItem('token');
        const loggedIn = localStorage.getItem('loggedIn');
        if (token && loggedIn === 'true') {
          setLoggedIn(true);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const handleLogin = (userData) => {
    setLoggedIn(true);
    localStorage.setItem('token', userData.token);
    localStorage.setItem('loggedIn', 'true');
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUserData(null);
    localStorage.removeItem('token');
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('email');
    window.location.href = '/';
  };

  const handleSignUpSuccess = (userData) => {
    localStorage.setItem('token', userData.token);
    localStorage.setItem('loggedIn', 'true');
  };

  return (
    <div className="app-container">
      <div className="background-image"></div>
      <Router>
        <div className="App">
          <header className="navbar">
            <h1>Volcanoes of the World</h1>
            <nav>
              <ul className="nav-links">
                <li>
                  <Link to="/" className="nav-link">Home</Link>
                </li>
                <li>
                  <Link to="/volcanoList" className="nav-link">Volcano List</Link>
                </li>
                <li>
                  {!loggedIn && (
                    <Link to="/signup" className="nav-link">Sign Up</Link>
                  )}
                </li>
                {!loggedIn ? (
                  <li>
                    <Link to="/login" className="nav-link">Login</Link>
                  </li>
                ) : (
                  <>
                    <li>
                      <button className="other-buttons" onClick={handleLogout}>Logout</button>
                    </li>
                  </>
                )}
              </ul>
            </nav>
          </header>
          <div className="content">
            <Switch>
              <Route path="/" exact render={() => <Home successMessage={successMessage} loggedIn={loggedIn} userData={userData} />} />
              <Route path="/volcanoList" render={(props) => <VolcanoList {...props} countries={countries} />} />
              <Route path="/signup" render={() => <SignUpForm onSignUpSuccess={handleSignUpSuccess} />} />
              <Route path="/login" render={(props) => <LoginForm {...props} onLogin={handleLogin} />} />
              <Route path="/volcano/:id" component={IndividualVolcano} />
            </Switch>
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;
