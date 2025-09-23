import React, { Suspense, useState } from "react";
import "./App.css";
import Countries from "./component/countries/Countries";
import Modal from "./component/modal/Modal";

const countriesPromise = fetch(
  "https://openapi.programming-hero.com/api/all"
).then((res) => res.json());

function App() {
  return (
    <>
      <Suspense fallback={<h2>Countries data loading...</h2>}>
        <Countries countriesPromise={countriesPromise} />
      </Suspense>
    </>
  );
}

export default App;
