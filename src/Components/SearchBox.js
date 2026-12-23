import React from "react";


                     //we got this func as props
const SearchBox = ({ searchChange }) => {// ok this SearchBox comp(the child)  has been called in App comp(the father) and a func passed to it
                                         // means whenever input changed in searchBox use the given func from App(father) 
  return (

    <div>
      <input
        className="pa3 b--green bg-light-blue"
        type="search"
        placeholder="searchRobots"//default thing  wroted  in  searchBox field
        onChange={searchChange} //this is func that we reciveid from app whe put that into a Onchange event
      />
    </div>

  );
};

export default SearchBox;
