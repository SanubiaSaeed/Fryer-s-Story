import "../Components/location.css";

const Location = () => {
  return (
    <div className="map" id="map">
      <h1>Find us on Map...</h1>
      <h5 style={{ display: "inline" }}>ADDRESS :</h5>{" "}
      <h5 style={{ display: "inline", color: "rgb(241, 162, 15)" }}>
        Marris Road Near City Center mall Aligarh..
      </h5>
      <div className="row">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1048.3446403841956!2d78.08333968599575!3d27.895927289207936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1728029033955!5m2!1sen!2sin"
          height="400px"
          style={{
            border: "3px solid rgb(241, 162, 15)",
            padding: "0",
            margin: "0",
          }}
          allowfullscreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};
export default Location;
