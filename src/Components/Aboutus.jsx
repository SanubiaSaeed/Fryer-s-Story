import '../Components/Aboutus.css'

const AboutUs = () => {
    return (
        <div className="row" id="aboutus"> 
        <h1>About us...</h1>
        <div className="col-md-4 ">
            <h2 style={{color: "rgb(241, 162, 15) ;"}}>Fryer Story <i className="fa-solid fa-utensils"></i></h2>
        <p>Welcome to Fryer Story, where culinary passion meets a warm, inviting atmosphere. Founded in 2019, our mission is to create a memorable dining experience that celebrates the flavors of Cuisine/Region while showcasing the finest locally sourced ingredients.
    
            At Fryer Story, we believe that great food brings people together. Our talented chefs craft each dish with care, blending traditional recipes with innovative techniques to tantalize your taste buds. Whether you’re here for a casual meal with friends or a special celebration, our diverse menu has something for everyone.
            
            Our dedicated team is committed to providing exceptional service, ensuring that every visit feels like a special occasion. From our thoughtfully curated wine selection to our artisanal desserts, we strive to create a feast for all your senses.
            
            Join us at Fryer Story and experience the heart of Aligarh through our food. We cant wait to welcome you to our table!</p>
        </div >
        <div className="col-md-8">
        <img src="backgound2.jpg" height="500px" alt="" />
    </div>
    </div>
    )
}
 export default AboutUs;