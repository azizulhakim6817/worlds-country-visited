import { use, useState } from "react";

import "./Countries.css";
import Country from "./../country/Country";

const Countries = ({ countriesPromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlags, setVisitiedFlags] = useState([]);

  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;

  const handleVisitedCountries = (country) => {
    if (!visitedCountries.includes(country)) {
      const newCountries = [...visitedCountries, country];
      setVisitedCountries(newCountries);
    } else {
      setVisitedCountries(
        visitedCountries.filter((count) => count !== country)
      );
    }
  };

  const handleVisitedFlags = (flag) => {
    if (!visitedFlags.includes(flag)) {
      const newvisitedFlags = [...visitedFlags, flag];
      setVisitiedFlags(newvisitedFlags);
    } else {
      setVisitiedFlags(visitedFlags.filter((c) => c !== flag));
    }
  };

  return (
    <>
      <div>
        <h1 className="countris-h1">IN THIS COUNTRIES : {countries.length}</h1>
        <h3 className="countris-h3">
          TOTAL COUNTRIES VISITED : {visitedCountries.length || 0}
        </h3>
        <h3 className="countris-h3">
          TOTAL FLAGS VISITED : {visitedFlags.length}
        </h3>
      </div>
      <div style={{ textAlign: "center" }}>
        {visitedFlags.map((flag, i) => (
          <img key={i} className="image-size" src={flag} alt="" />
        ))}
      </div>
      <img src="" alt="" />
      <div className="countris">
        {countries.map((country, i) => (
          <Country
            key={i}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
            handleVisitedFlags={handleVisitedFlags}
            visitedFlags={visitedFlags}
          ></Country>
        ))}
      </div>
    </>
  );
};

export default Countries;
