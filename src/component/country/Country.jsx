import { useState } from "react";
import "./Country.css";

const Country = ({
  country,
  handleVisitedCountries,
  handleVisitedFlags,
  visitedFlags,
}) => {
  const [visited, setVisited] = useState(false);
  const [open, setOpen] = useState(false);
  //console.log(country);

  const handleVisited = () => {
    if (!visited) {
      setVisited(true);
    } else {
      setVisited(false);
    }
    handleVisitedCountries(country);
  };

  return (
    <div>
      <div className={`country ${visited && "visited-country"}`}>
        <div className="country-image">
          <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
        </div>
        <hr
          style={{ border: "none", height: "1px", backgroundColor: "gray" }}
        />

        <div>
          <h2 className="mar-padd-0">Name : {country.name.common}</h2>
          <p className="mar-padd-0">
            <span className="bold">Populations : </span>{" "}
            {country.population.population}
          </p>
          <p className="mar-padd-0">
            <span className="bold">Area :</span> {country.area.area}
            {country.area.area > 30000 ? " Big Country" : " Small Country"}
          </p>
          <button
            key={country}
            onClick={() => handleVisited(country)}
            className="btn mar-padd-0"
          >
            {visited ? "Visited" : "Not Visited"}
          </button>

          <button
            onClick={() => handleVisitedFlags(country.flags.flags.png)}
            className="btn-2 mar-padd-0"
          >
            {visitedFlags.includes(country.flags.flags.png)
              ? "Add Visited Flag"
              : "Not Visited Flag"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Country;
