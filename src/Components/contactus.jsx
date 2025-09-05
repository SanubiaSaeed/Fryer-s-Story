import '../Components/contactus.css';

const ContactUs = () => {
  return (
    <div id="contactus">
      <h1>Contact us :</h1>
      <h3 style={{ display:" inline"}}> Email: </h3>{" "}
      <h3 style={{ display:" inline", color: "#ff9911" }}>
        FryerStory@gmail.com
      </h3>
      <div className="mt-2 mb-4">
        <h3 style={{ display: "inline" }}> Phone no : </h3>{" "}
        <h3 style={{ display: "inline", color: "#ff9911" }}>12345xxx9000</h3>
      </div>{" "}
      <h5 className="mb-3">...OR use the following form to Message me</h5>
      <div className="row form">
        <div className="col-lg-6">
          <input
            type="text"
            style={{
              border: "2px solid #ff9911",
              backgroundcolor: "rgb(250, 236, 220)",
            }}
            className="form-control mb-5"
            id="exampleFormControlInput1"
            placeholder="Your Name..."
          />
          <input
            type="email"
            style={{
              border: "2px solid #ff9911",
              backgroundcolor: "rgb(250, 236, 220)",
            }}
            className="form-control mb-5"
            id="exampleFormControlInput1"
            placeholder="Your Email..."
          />
          <input
            type="text"
            style={{
              border: "2px solid #ff9911",
              backgroundcolor: "rgb(250, 236, 220)",
            }}
            className="form-control"
            id="exampleFormControlInput1"
            placeholder="Your Number..."
          />
        </div>

        <div className="col-lg-6">
          <textarea
            style={{
              height: "210px",
              width: "400px",
              border: " 2px solid #ff9911",
              backgroundcolor: "rgb(250, 236, 220)",
            }}
            className="form-control"
            id="exampleFormControlTextarea1"
            rows="5"
          >
            Your Message...
          </textarea>
        </div>
        <div className="sendMSG">
          <button style={{ width: "200px" }} type="button" className="btn ">
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
};
export default ContactUs;