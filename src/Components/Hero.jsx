import '../Components/Hero.css'

const Hero = () => {
  return (
    <div className="background">
      <div className="content">
        <h1>Where every flavor tells a story</h1>
      </div>
      <div className="row order">
        <div className="col-6 ">
          <h3 style={{display: "inline", color: "rgb(241, 162, 15)"}}>ORDER ON: 12345xxx9000...</h3>{" "}
        </div>
        <div className="col-6" style={{color: "rgb(241, 162, 15)"}}>
          {" "}
          <h3>www.website.com.... </h3>
        </div>
      </div>
   </div>
  );
};
export default Hero;
