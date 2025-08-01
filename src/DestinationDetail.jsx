import React from "react";
import styled from "styled-components";
import { destinations } from "./Destinations";
import { useParams } from "react-router-dom";

const DetailContainer = styled.div`
  max-width: 600px;
  margin: auto;
`;

const DetailImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 8px;
  margin-bottom: 20px;
`;

const DetailButton = styled.button`
  background: #dba334e5;
  color: #fff;
  border: none;
  padding: 10px;
  border-radius: 4px;
  cursor: pointer;
`;

const DestinationDetail = () => {
  const { id } = useParams();
  console.log("destinationId", id);
  const destination = destinations.find((des) => des.id === parseInt(id));
  console.log("destination", destination);
  if (!destination) {
    return (
      <div
        style={{
          textAlign: "center",
        }}
      >
        Destination not found
      </div>
    );
  }

  return (
    <DetailContainer>
      <h2>{destination.name}</h2>
      <DetailImage src={destination.image} alt={destination.name} />
      <p>{destination.description}</p>
      <p>Rating: {destination.rating || "Not available"}</p>
      <p>
        Best time to visit:
        {destination.bestTime || "Not specified"}
      </p>
      <DetailButton>Book Now</DetailButton>
    </DetailContainer>
  );
};

export default DestinationDetail;
